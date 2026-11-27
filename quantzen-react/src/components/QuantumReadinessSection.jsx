import { Link } from "react-router-dom";
import { ShieldCheck, ArrowRight, FileCheck2, Cpu, Landmark } from "lucide-react";
import { QuantZenMark } from "./QuantZenMark";

const readinessMilestones = [
  {
    date: "May 2026",
    region: "India · RBI Q-SAFE",
    detail: "Reserve Bank of India expert committee advancing quantum-safe financial ecosystems & CBOM readiness.",
    icon: Landmark,
  },
  {
    date: "Jan 1, 2027",
    region: "USA · NSA CNSA 2.0",
    detail: "Procurement gate initiating the software, firmware, and networking transition for national security systems.",
    icon: ShieldCheck,
  },
  {
    date: "May 13, 2027",
    region: "India · DPDP Rules",
    detail: "Full enforcement of statutory security safeguard & cryptographic hygiene obligations.",
    icon: FileCheck2,
  },
  {
    date: "Dec 11, 2027",
    region: "EU · Cyber Resilience Act",
    detail: "Mandatory lifecycle vulnerability management, SBOM/CBOM transparency, and crypto-agility for digital products.",
    icon: Cpu,
  },
];

export default function QuantumReadinessSection() {
  return (
    <div className="relative overflow-hidden pt-4 pb-14">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/3 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(99,102,241,0.14), rgba(186,230,253,0.2), transparent)",
        }}
      />

      <div className="relative mx-auto flex max-w-[1040px] flex-col items-center px-6 text-center">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-indigo-700 uppercase">
          Evidence-Based Quantum Readiness
        </span>

        <h2
          className="max-w-[780px] text-[30px] font-extrabold tracking-tight max-[600px]:text-[23px]"
          style={{
            background: "linear-gradient(135deg, #2563eb, #4f46e5)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Regulatory deadlines are fixed. Readiness starts with proof.
        </h2>

        <p className="mt-3 max-w-[680px] text-[15px] leading-relaxed text-slate-600 max-[600px]:text-[14px]">
          Rather than guessing a single calendar date, <QuantZenMark /> separates verifiable
          regulatory transition gates from cryptographically relevant quantum computer
          (CRQC) resource modeling - so enterprises can inventory cryptography, eliminate
          agility bottlenecks, and prove compliance inside their own perimeter.
        </p>

        <div className="mt-8 grid w-full grid-cols-4 gap-4 text-left max-[960px]:grid-cols-2 max-[560px]:grid-cols-1">
          {readinessMilestones.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.region}
                className="rounded-2xl border border-indigo-100 bg-white/95 p-4.5 shadow-[0_4px_20px_rgba(99,102,241,0.06)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-700">
                    {m.date}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 text-white">
                    <Icon size={15} />
                  </span>
                </div>
                <h3 className="text-[14px] font-bold text-slate-900">{m.region}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-600">{m.detail}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/whynow"
            className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-indigo-700 no-underline transition-colors hover:border-indigo-400 hover:bg-indigo-50"
          >
            View Regulatory Timeline
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 px-5 py-2.5 text-[13.5px] font-semibold !text-white no-underline shadow-[0_4px_18px_rgba(99,102,241,0.28)] transition-transform hover:-translate-y-0.5"
          >
            Schedule Readiness Assessment
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
