import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck, Rocket, Lock, Fingerprint, Link2,
  BadgeCheck, Sparkles, ShieldPlus, Compass, EyeOff,
} from "lucide-react";
import { QuantZenMark } from "./QuantZenMark";

const items = [
  { letter: "Q", word: "Quantum-Safe", icon: <ShieldCheck size={18} />, body: "NIST-standardized post-quantum cryptography (ML-KEM, ML-DSA, SLH-DSA) and hybrid schemes engineered for long-term resilience." },
  { letter: "R", word: "Risk & Resource Modeled", icon: <Rocket size={18} />, body: "IBM Qiskit StatevectorSampler and Gidney-Ekera resource estimation separate regulatory compliance gates from CRQC hardware forecasts." },
  { letter: "S", word: "Self-Hosted & Private", icon: <Lock size={18} />, body: "Runs inside client-controlled, on-premises, or air-gapped perimeters so source code, firmware binaries, and keys stay local." },
  { letter: "T", word: "Three-Layer Architecture", icon: <Fingerprint size={18} />, body: "Unified security intelligence spanning hardware/embedded firmware, cloud/PKI infrastructure, and application/API layers." },
  { letter: "U", word: "Unified CBOM Discovery", icon: <Link2 size={18} />, body: "6-language Tree-sitter AST, offline binary inspection, 11-service AWS discovery, and eBPF probing exported to CycloneDX CBOM." },
  { letter: "V", word: "Verifiable Audit Chain", icon: <BadgeCheck size={18} />, body: "SHA-256 hash-chained audit trails and 19-framework compliance mapping produce defensible evidence for auditors and regulators." },
  { letter: "W", word: "Without Core Rewrites", icon: <Sparkles size={18} />, body: "Fail-closed bubblewrap migration sandboxes and human-in-the-loop diffs let teams modernize cryptography without breaking systems." },
  { letter: "X", word: "eXecution via Agentic AI", icon: <ShieldPlus size={18} />, body: "24/7 SSRF-safe autonomous Red Agent continuously verifies endpoints, APIs, and cryptographic posture alongside encrypted workflows." },
  { letter: "Y", word: "Your Agility Path", icon: <Compass size={18} />, body: "Fixed-buffer friction scoring (/cbom/agility) and key custody provenance (/cbom/provenance) highlight real upgrade blockers first." },
  { letter: "Z", word: "Zero Infrastructure Replacement", icon: <EyeOff size={18} />, body: "No rip-and-replace required. QuantZen™ layers onto existing banking, enterprise, cloud, and OEM pipelines." },
];

function QtoZRow({ item, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const isLeft = index % 2 === 0;

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative flex items-center gap-6 py-7 max-[760px]:!flex-row max-[760px]:gap-4 max-[760px]:py-5 ${
        isLeft ? "flex-row" : "flex-row-reverse text-right"
      }`}
    >
      <div
        className={`flex-1 transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        } max-[760px]:text-left`}
        style={{ transitionDelay: `${(index % 2) * 80}ms` }}
      >
        <div
          className={`inline-flex max-w-[380px] flex-col gap-2 rounded-2xl border border-[#eaeaf2] bg-white p-5 shadow-[0_2px_16px_rgba(99,102,241,0.06)] transition-all hover:border-indigo-200 hover:shadow-[0_6px_24px_rgba(99,102,241,0.12)] ${
            isLeft ? "items-end text-right max-[760px]:items-start max-[760px]:text-left" : "items-start text-left"
          }`}
        >
          <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-600">
            {item.icon}
            {item.word}
          </span>
          <p className="text-[13.5px] leading-[1.65] text-slate-600">{item.body}</p>
        </div>
      </div>

      <div className="relative z-10 flex flex-shrink-0 flex-col items-center">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-full text-[19px] font-extrabold text-white transition-all duration-700 ${
            visible ? "scale-100 opacity-100" : "scale-50 opacity-0"
          }`}
          style={{
            background: "linear-gradient(135deg,#6366f1,#7dd3fc)",
            boxShadow: visible ? "0 0 0 6px rgba(99,102,241,0.1)" : "none",
          }}
        >
          {item.letter}
        </div>
      </div>

      <div className="flex-1 max-[760px]:hidden" />
    </div>
  );
}

export default function QtoZSection() {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/3 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(99,102,241,0.14), rgba(186,230,253,0.2), transparent)",
        }}
      />
      <div className="relative mx-auto max-w-[880px] px-6">
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-indigo-500">
            A-Z of security · Q-Z of <QuantZenMark />
          </span>
          <h2 className="mt-3.5 max-w-[700px] text-[34px] font-bold text-slate-900 max-[860px]:text-[27px]">
            Your{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                backgroundSize: "200% auto",
                animation: "shimmer 3s linear infinite",
              }}
            >
              Q to Z
            </span>{" "}
            of <QuantZenMark />
          </h2>
          <p className="mt-4.5 max-w-[580px] text-lg leading-relaxed text-gray-600">
            Ten engineering principles unifying Post-Quantum Cryptography and Autonomous
            AI Security Intelligence across the entire stack.
          </p>
        </div>

        <div className="relative">
          <div
            className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 max-[760px]:left-6"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(99,102,241,0.25) 8%, rgba(99,102,241,0.25) 92%, transparent)",
            }}
          />
          {items.map((item, i) => (
            <QtoZRow key={item.letter} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
