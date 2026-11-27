import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { QuantZenMark } from "./QuantZenMark";

function Iso9001Badge() {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs">
      <svg width="24" height="24" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.2" />
        <text x="20" y="18" textAnchor="middle" fill="#312E81" fontSize="8" fontWeight="800" fontFamily="system-ui, sans-serif">
          ISO
        </text>
        <text x="20" y="27" textAnchor="middle" fill="#4F46E5" fontSize="8" fontWeight="800" fontFamily="system-ui, sans-serif">
          9001
        </text>
      </svg>
      <div className="text-left leading-tight">
        <span className="block text-[11px] font-semibold text-slate-900">ISO 9001:2015 Certified</span>
        <span className="block text-[10px] font-mono text-slate-500">No. E20260852167</span>
      </div>
    </div>
  );
}

function Iso27001Badge() {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs">
      <svg width="24" height="24" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M20 3L33 8V19C33 27.5 27.2 34.2 20 37C12.8 34.2 7 27.5 7 19V8L20 3Z"
          fill="#F0FDFA"
          stroke="#0D9488"
          strokeWidth="2.2"
        />
        <text x="20" y="18" textAnchor="middle" fill="#134E4A" fontSize="7.5" fontWeight="800" fontFamily="system-ui, sans-serif">
          ISO
        </text>
        <text x="20" y="26.5" textAnchor="middle" fill="#0D9488" fontSize="7.2" fontWeight="800" fontFamily="system-ui, sans-serif">
          27001
        </text>
      </svg>
      <div className="text-left leading-tight">
        <span className="block text-[11px] font-semibold text-slate-900">ISO/IEC 27001:2022</span>
        <span className="block text-[10px] font-mono text-slate-500">No. ECI/2608/4684</span>
      </div>
    </div>
  );
}

function PatentPendingBadge() {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-amber-200/90 shadow-2xs">
      <svg width="24" height="24" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.2" />
        <path d="M20 10L22.5 15.2L28.2 16L24.1 20L25.1 25.7L20 23L14.9 25.7L15.9 20L11.8 16L17.5 15.2L20 10Z" fill="#F59E0B" />
      </svg>
      <div className="text-left leading-tight">
        <span className="block text-[11px] font-semibold text-slate-900">Patent Pending</span>
        <span className="block text-[10px] font-mono text-amber-700">App. No. 202641078837</span>
      </div>
    </div>
  );
}

export default function AnimatedHero() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-slate-100">
      {/* Subtle Clean Ambient Tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[560px] w-[680px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(99,102,241,0.10), rgba(14,165,233,0.08), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-[1160px] px-6 sm:px-10 pt-10 sm:pt-14 pb-10">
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
              The Post-Quantum Cryptography &amp;{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg, #4f46e5, #0284c7, #0d9488)",
                }}
              >
                Autonomous AI Intelligence
              </span>{" "}
              Platform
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

        {/* Clean Single-Row Enterprise Trust & Certification Bar (Zero Duplication) */}
        <div className="mt-10 pt-6 border-t border-slate-200/80 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <img
              src="/quantnexus-logo.png"
              alt="QuantNexus Technology Private Limited"
              className="h-8 w-auto object-contain"
            />
            <div className="text-left leading-tight">
              <p className="text-[13px] font-bold text-slate-900 m-0">
                QuantNexus Technology Private Limited
              </p>
              <p className="text-[10.5px] font-mono text-slate-500 m-0">
                CIN: U63999KA2026PTC222762
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Iso9001Badge />
            <Iso27001Badge />
            <PatentPendingBadge />
            <span className="inline-flex items-center px-3 py-2 rounded-full bg-slate-50 border border-slate-200/90 text-[11px] font-semibold text-slate-700">
              DPIIT Startup Recognition
            </span>
            <span className="inline-flex items-center px-3 py-2 rounded-full bg-slate-50 border border-slate-200/90 text-[11px] font-semibold text-slate-700">
              National Quantum Mission Aligned
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
