import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, CheckCircle2, FileText, ArrowUpRight } from "lucide-react";
import { QuantZenMark } from "./QuantZenMark";

const MARQUEE_ICONS = [
  {
    src: "/badge-iso9001.png",
    alt: "ISO 9001:2015 Certified",
    className: "h-[126px] sm:h-36 w-auto",
  },
  {
    src: "/badge-iso27001.png",
    alt: "ISO/IEC 27001:2022 Certified",
    className: "h-[126px] sm:h-36 w-auto",
  },
  {
    src: "/badge-patent.png",
    alt: "Indian Patent Pending 202641078837",
    className: "h-[126px] sm:h-36 w-auto",
  },
  {
    src: "/badge-dpiit.png",
    alt: "DPIIT Startup India Recognized (Certificate No. DIPP285619)",
    className: "h-[126px] sm:h-36 w-auto",
  },
];

function MarqueeTrackSet({ keyPrefix }) {
  // Repeat 2x per half (wide horizontal HQ banners) so wide viewports never show empty gaps
  const items = [...MARQUEE_ICONS, ...MARQUEE_ICONS];
  return (
    <div className="flex items-center shrink-0 gap-10 sm:gap-14 pr-10 sm:pr-14">
      {items.map((item, idx) => (
        <img
          key={`${keyPrefix}-${idx}`}
          src={item.src}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          className={`${item.className} object-contain shrink-0 select-none mix-blend-multiply transition-transform duration-200 hover:scale-105`}
        />
      ))}
    </div>
  );
}

export default function AnimatedHero() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-slate-100">
      <style>{`
        @keyframes qz-marquee-ltr {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .qz-marquee-track {
          display: flex;
          width: max-content;
          animation: qz-marquee-ltr 38s linear infinite;
          will-change: transform;
        }
        .qz-marquee-wrap:hover .qz-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .qz-marquee-track {
            animation: none;
            transform: translateX(0%);
          }
        }
      `}</style>

      {/* Subtle Clean Ambient Tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[560px] w-[680px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(99,102,241,0.10), rgba(14,165,233,0.08), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-[1160px] px-6 sm:px-10 pt-6 sm:pt-8 pb-6">
        {/* Top-Right Cybersecurity Paper CTA */}
        <div className="flex justify-end mb-5">
          <a
            href="/QuantNexus_QuantZen_Cybersecurity_Paper_v1.0.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-white/95 hover:border-indigo-500 hover:bg-indigo-50/70 px-4 py-2 text-[12.5px] font-semibold text-indigo-700 no-underline shadow-[0_4px_14px_rgba(79,70,229,0.08)] transition-all hover:-translate-y-0.5"
          >
            <FileText size={14} className="text-indigo-600 shrink-0" />
            <span>QuantNexus &amp; QuantZen™ Cybersecurity Paper</span>
            <ArrowUpRight size={14} className="text-indigo-500 shrink-0" />
          </a>
        </div>

        {/* Clean 2-Column Wiz-Style Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
          {/* Left Column: Crisp Headline + Value Prop + Dual CTA */}
          <div className="lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3.5 py-1 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-indigo-700">
                Indian Patent App. No.: 202641078837 · Patent Pending
              </span>
            </div>

            <h1 className="font-disp text-[34px] sm:text-[44px] lg:text-[46px] font-bold tracking-[-0.03em] leading-[1.1] text-slate-950 m-0">
              The Autonomous Agentic AI Platform for{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg, #4f46e5, #0284c7, #0d9488)",
                }}
              >
                Post-Quantum Cybersecurity.
              </span>
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.65] text-slate-600 max-w-[540px]">
              Built by <strong className="font-semibold text-slate-900">QuantNexus Technology Private Limited</strong>,{" "}
              <strong className="font-semibold text-slate-900"><QuantZenMark tmClassName="text-indigo-600" /></strong> unifies
              CycloneDX CBOM discovery, crypto-agility remediation, sandboxed NIST PQC migration, and
              24/7 AI security verification without replacing existing infrastructure.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 hover:bg-indigo-700 px-6 py-3 text-[14px] font-semibold text-white no-underline shadow-[0_8px_22px_rgba(79,70,229,0.28)] transition-all hover:-translate-y-0.5"
              >
                Request a Demo
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/product"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white hover:border-indigo-400 hover:text-indigo-700 px-6 py-3 text-[14px] font-semibold text-slate-800 no-underline transition-all"
              >
                Explore Platform Architecture
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-teal-600" />
                6-Language AST &amp; Binary CBOM
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-teal-600" />
                Sandboxed NIST PQC Migration
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-teal-600" />
                Air-Gapped &amp; On-Prem Ready
              </span>
            </div>
          </div>

          {/* Right Column: Clean Seamless HQ Cybersecurity Illustration */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full max-w-[540px]">
              <img
                src="/hero-cyber-bg.jpg"
                alt="QuantZen enterprise cybersecurity padlock, cryptographic key, and security engineer"
                className="w-full h-auto object-contain select-none mix-blend-multiply"
              />

              {/* Subtle Floating Verify-Route-Prove Tag */}
              <div className="hidden sm:inline-flex items-center gap-2 absolute top-4 right-2 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 px-3.5 py-1.5 shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[11px] font-semibold text-slate-800">
                  Verify → Route → Prove
                </span>
              </div>

              {/* Subtle Floating Perimeter Readiness Tag */}
              <div className="hidden sm:inline-flex items-center gap-2 absolute bottom-4 left-2 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 px-3.5 py-2 shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
                <ShieldCheck size={15} className="text-indigo-600 shrink-0" />
                <span className="text-[11.5px] font-semibold text-slate-800">
                  Zero Code Exfiltration · Private Perimeter
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Wiz-Style Left-to-Right Animated Icon Scroller (Icons Only, No Wordings) */}
        <div
          className="mt-7 pt-5 border-t border-slate-200/80"
          aria-label="Certifications and Credentials"
        >
          <div className="qz-marquee-wrap relative overflow-hidden">
            {/* Left & Right Soft Edge Fade Masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent"
            />

            <div className="qz-marquee-track items-center py-1">
              <MarqueeTrackSet keyPrefix="set-a" />
              <MarqueeTrackSet keyPrefix="set-b" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
