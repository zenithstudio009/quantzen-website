import { Link } from "react-router-dom";
import GlobeAnimation from "./GlobeAnimation";

/**
 * Global keyframes for the CTA banner's globe.
 * Injected once at module scope so we don't fight Tailwind's arbitrary-value
 * animation syntax (which needs the keyframes registered in config anyway).
 */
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
      @keyframes qz-ring-fade {
        0%, 100% { opacity: 0.35; }
        50%      { opacity: 0.75; }
      }
      @media (prefers-reduced-motion: reduce) {
        [data-qz-anim] { animation: none !important; }
      }
    `}</style>
  );
}

const ctaButtonClass =
  "inline-flex items-center px-[18px] py-[9px] rounded-[9px] bg-gradient-to-br from-sky-500 to-indigo-500 !text-white text-[13.5px] font-semibold no-underline whitespace-nowrap border-none cursor-pointer shadow-[0_4px_18px_rgba(99,102,241,0.30),inset_0_1px_0_rgba(255,255,255,0.14)] transition-[transform,box-shadow] duration-[180ms] ease-out hover:shadow-[0_6px_22px_rgba(99,102,241,0.38),inset_0_1px_0_rgba(255,255,255,0.14)]";

export default function GlobeSection() {
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-slate-900 via-[#0b1230] to-indigo-950 px-7 py-10 sm:px-12 sm:py-16">
      <GlobeKeyframes />

      {/* Ambient glow blobs */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-indigo-500/25 blur-[110px]"
        data-qz-anim
        style={{ animation: "qz-pulse-glow 6s ease-in-out infinite" }}
      />
      <div className="pointer-events-none absolute -bottom-28 -left-10 h-[300px] w-[300px] rounded-full bg-sky-500/15 blur-[100px]" />

      <div className="relative z-10 flex flex-wrap items-center gap-10">
        <div className="max-w-[440px]">
          <span className="inline-block mb-4 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[11px] tracking-[0.12em] text-sky-300 uppercase">
            Quantum Safe, Today
          </span>
          <h3 className="font-disp text-[26px] sm:text-[32px] font-semibold leading-tight text-white">
            Secure your infrastructure against the quantum threat
          </h3>
          <p className="mt-3.5 max-w-[380px] text-[14px] leading-relaxed text-slate-300">
            A PQC agile architecture that protects APIs and biometric authentication for banks, telecom operators, and enterprises without replacing what already works.
          </p>
          <Link to="/contact" className={`${ctaButtonClass} mt-6`}>
            Get started
          </Link>
        </div>
      </div>

      {/* Globe: anchored to the bottom-right corner of the card */}
      <div
        className="pointer-events-none absolute -right-12 -bottom-16 h-[220px] w-[220px] sm:-right-16 sm:-bottom-20 sm:h-[320px] sm:w-[320px] lg:-right-20 lg:-bottom-24 lg:h-[380px] lg:w-[380px]"
        data-qz-anim
        style={{
          transform: "perspective(900px) rotateY(-22deg) rotateX(8deg)",
          animation: "qz-float-globe 7s ease-in-out infinite",
        }}
      >
        <GlobeAnimation className="h-full w-full drop-shadow-[0_0_70px_rgba(56,189,248,0.35)]" />
      </div>
    </div>
  );
}