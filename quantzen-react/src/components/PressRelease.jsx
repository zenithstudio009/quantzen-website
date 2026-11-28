import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { QuantZenMark } from "./QuantZenMark";

const SLIDES = [
  {
    id: "patent-platform",
    date: "PATENT PENDING · 202641078837",
    heading: "QuantZen™ Unifies Post-Quantum Cryptography and Autonomous AI Security Intelligence",
    paragraphs: [
      "Developed in Bengaluru by QuantNexus Technology Private Limited, QuantZen™ delivers full-stack cryptographic discovery (CycloneDX CBOM), fixed-buffer agility scoring, and sandboxed NIST PQC migration inside private perimeters.",
      "Under Indian Patent Application No. 202641078837 (Patent Pending), the Verify → Route → Prove architecture secures applications, cloud infrastructure, and embedded firmware without replacing legacy cores.",
    ],
    card: "platformDark",
  },
  {
    id: "iso-certification",
    date: "AUGUST 2026 · CERT. NO. E20260852167",
    heading: "QuantNexus Achieves ISO 9001:2015 Quality Certification & Expands Indigenous PQC Lab",
    paragraphs: [
      "QuantNexus Technology Private Limited received ISO 9001:2015 (Cert. No. E20260852167) and ISO/IEC 27001:2022 (Cert. No. ECI/2608/4684) certifications valid through August 2029 alongside DPIIT startup recognition (DIPP285619).",
      "Aligned with India's National Quantum Mission (NQM), the HSR Layout cybersecurity lab focuses on indigenous, enterprise-grade protection for banking, fintech, embedded OEM, and critical infrastructure environments.",
    ],
    card: "isoLight",
  },
  {
    id: "regulatory-readiness",
    date: "2026-2027 COMPLIANCE HORIZON",
    heading: "Preparing Financial & Embedded Infrastructure for RBI Q-SAFE, DPDP Rules & CNSA 2.0",
    paragraphs: [
      "With RBI Q-SAFE (May 2026), NSA CNSA 2.0 procurement gates (Jan 2027), DPDP Rules enforcement (May 2027), and the EU Cyber Resilience Act (Dec 2027), enterprises require verifiable cryptographic inventories now.",
      "QuantZen™ replaces guesswork with evidence: 6-language AST discovery, 11-service read-only AWS mapping, IBM Qiskit CRQC resource modeling, and SHA-256 chained audit packs.",
    ],
    card: "architectureDark",
  },
];

const ROTATE_MS = 3800;
const FADE_MS = 300;
const CYCLE_MS = ROTATE_MS + FADE_MS;
const MAX_PAUSE_MS = 10000;

export default function PressRelease() {
  const [index, setIndex] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);

  const pausedRef = useRef(false);
  const fadeInRef = useRef(true);
  const slideStartRef = useRef(null);
  const pauseStartedAtRef = useRef(null);
  const rafRef = useRef(null);

  const [, setPausedState] = useState(false);
  const setPaused = useCallback((val) => {
    pausedRef.current = val;
    setPausedState(val);
  }, []);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    function tick(timestamp) {
      if (slideStartRef.current == null) {
        slideStartRef.current = timestamp;
      }

      if (pausedRef.current) {
        if (pauseStartedAtRef.current == null) {
          pauseStartedAtRef.current = timestamp;
        } else if (timestamp - pauseStartedAtRef.current > MAX_PAUSE_MS) {
          pausedRef.current = false;
          setPausedState(false);
        }
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      if (pauseStartedAtRef.current != null) {
        const pausedFor = timestamp - pauseStartedAtRef.current;
        slideStartRef.current += pausedFor;
        pauseStartedAtRef.current = null;
      }

      const elapsed = timestamp - slideStartRef.current;

      if (elapsed >= ROTATE_MS && fadeInRef.current) {
        fadeInRef.current = false;
        setFadeIn(false);
      }

      if (elapsed >= CYCLE_MS) {
        setIndex((prev) => (prev + 1) % SLIDES.length);
        fadeInRef.current = true;
        setFadeIn(true);
        slideStartRef.current = timestamp;
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const slide = SLIDES[index];

  const handlePointerEnter = (e) => {
    if (e.pointerType === "mouse") setPaused(true);
  };
  const handlePointerLeave = (e) => {
    if (e.pointerType === "mouse") setPaused(false);
  };

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
      <style>{`
        .pr-transition {
          transition: opacity ${FADE_MS}ms ease, transform ${FADE_MS}ms ease;
        }
        .pr-hidden {
          opacity: 0;
          transform: translateY(14px);
        }
        .pr-shown {
          opacity: 1;
          transform: translateY(0);
        }
        .pr-card-hidden {
          opacity: 0;
          transform: translateY(14px) scale(0.97);
        }
        .pr-card-shown {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      `}</style>

      <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12 lg:mb-14">
        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 text-indigo-600 text-xs sm:text-sm font-semibold px-3.5 sm:px-4 py-1.5 mb-5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M7 8h10M7 12h10M7 16h6" />
          </svg>
          COMPANY &amp; PLATFORM UPDATES
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-3 sm:mb-4">
          Verified Milestones
        </h2>
        <p className="text-gray-500 text-base sm:text-lg px-2">
          Indigenous deep-tech cybersecurity engineering from Bengaluru, India
        </p>

        <div className="mt-4 flex items-center justify-center gap-1">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setIndex(idx);
                setFadeIn(true);
                fadeInRef.current = true;
                slideStartRef.current = performance.now();
              }}
              aria-label={`Show update ${idx + 1}`}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center bg-transparent border-0 p-2 cursor-pointer"
            >
              <span
                className={`block h-2 rounded-full transition-all ${
                  idx === index ? "w-7 bg-indigo-600" : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div
        className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        <div
          className={`pr-transition text-center lg:text-left ${fadeIn ? "pr-shown" : "pr-hidden"}`}
          style={{ minHeight: 220 }}
        >
          <p className="text-indigo-600 font-mono font-semibold text-xs sm:text-sm tracking-wide mb-2.5 sm:mb-3">
            {slide.date}
          </p>
          <h3 className="text-2xl sm:text-2xl lg:text-3xl font-bold text-gray-900 leading-tight mb-4 sm:mb-5">
            {slide.heading}
          </h3>
          {slide.paragraphs.map((p, i) => (
            <p key={i} className="text-gray-600 text-sm sm:text-base leading-relaxed mb-3.5 sm:mb-4">
              {p}
            </p>
          ))}
        </div>

        <div className="relative flex justify-center lg:justify-end w-full" style={{ minHeight: 260 }}>
          <div className="absolute -inset-6 bg-indigo-100/50 blur-3xl rounded-full" />
          <div
            className={`relative pr-transition w-full max-w-[560px] ${
              fadeIn ? "pr-card-shown" : "pr-card-hidden"
            }`}
          >
            {slide.card === "platformDark" && <PlatformDarkCard />}
            {slide.card === "isoLight" && <IsoLightCard />}
            {slide.card === "architectureDark" && <ArchitectureDarkCard />}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlatformDarkCard() {
  return (
    <div className="relative w-full max-w-[560px] mx-auto">
      <div
        className="relative rounded-2xl overflow-hidden bg-white border border-gray-100"
        style={{ boxShadow: "0 30px 60px -15px rgba(30,20,80,0.35), 0 10px 25px -8px rgba(0,0,0,0.18)" }}
      >
        <div className="px-4 sm:px-6 pt-4 sm:pt-5 pb-3 sm:pb-4">
          <h4 className="text-base sm:text-lg font-bold text-gray-900 leading-snug">
            <QuantZenMark />: Verify → Route → Prove Architecture
          </h4>
          <p className="text-[11px] sm:text-xs text-gray-500 mt-2 flex items-center flex-wrap gap-1.5">
            <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded font-medium">
              Indian Patent App. No. 202641078837
            </span>
            <span>· QuantNexus Technology Pvt. Ltd.</span>
          </p>
        </div>

        <div className="relative h-48 sm:h-52 overflow-hidden bg-[#07071a] flex flex-col items-center justify-center px-6">
          <div className="pointer-events-none absolute -top-16 -left-16 w-[220px] h-[220px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,.55)_0%,transparent_70%)]" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 w-[220px] h-[220px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,.4)_0%,transparent_70%)]" />

          <img src="/Logo.png" alt="QuantZen" className="w-14 h-14 mb-2.5 relative z-10" />
          <div className="text-white text-xl sm:text-2xl font-bold relative z-10">
            <QuantZenMark tmClassName="text-sky-300" />
          </div>
          <p className="text-sky-200 text-[11px] sm:text-xs tracking-[0.16em] mt-2 font-mono uppercase relative z-10 text-center">
            PQC + AUTONOMOUS AI INTELLIGENCE
          </p>
        </div>
      </div>

      <div className="absolute -bottom-4 right-3 z-20">
        <ReadMoreButton to="/press" label="Read Press Brief" />
      </div>
    </div>
  );
}

function IsoLightCard() {
  return (
    <div className="relative w-full max-w-[560px] mx-auto">
      <div
        className="relative rounded-2xl overflow-hidden bg-white border border-slate-200"
        style={{ boxShadow: "0 30px 60px -15px rgba(30,20,80,0.28), 0 10px 25px -8px rgba(0,0,0,0.12)" }}
      >
        <div className="bg-gradient-to-r from-indigo-600 to-sky-500 px-5 py-3 flex items-center justify-between">
          <p className="font-mono font-bold text-white tracking-wider text-xs sm:text-sm uppercase">
            Verified Corporate Credentials
          </p>
          <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold text-white">
            Bengaluru, India
          </span>
        </div>

        <div className="px-6 py-6 text-center">
          <img
            src="/quantnexus-logo.png"
            alt="QuantNexus Technology Private Limited"
            className="mx-auto h-12 w-auto object-contain mb-4"
          />
          <h4 className="text-slate-900 font-bold text-lg sm:text-xl leading-snug">
            QuantNexus Technology Private Limited
          </h4>
          <p className="text-xs font-mono text-slate-500 mt-1.5">
            CIN: U63999KA2026PTC222762 · GSTIN: 29AABCQ2904R1ZX
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <span className="rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-[11px] font-semibold text-indigo-700">
              ISO 9001:2015 · E20260852167
            </span>
            <span className="rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-[11px] font-semibold text-sky-700">
              ISO/IEC 27001:2022 · ECI/2608/4684
            </span>
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-semibold text-emerald-700">
              DPIIT Recognized · DIPP285619
            </span>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 right-3 z-20">
        <ReadMoreButton to="/about" label="About QuantNexus" />
      </div>
    </div>
  );
}

function ArchitectureDarkCard() {
  return (
    <div className="relative w-full max-w-[560px] mx-auto">
      <div
        className="relative rounded-2xl overflow-hidden bg-slate-950 border border-indigo-500/30 p-4 sm:p-6"
        style={{ boxShadow: "0 30px 60px -15px rgba(30,20,80,0.42)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <img src="/Logo.png" alt="QuantZen" className="w-9 h-9 sm:w-10 sm:h-10 object-contain shrink-0" />
            <div className="min-w-0">
              <p className="text-white font-bold text-sm sm:text-base"><QuantZenMark /> Readiness Matrix</p>
              <p className="text-[11px] sm:text-xs font-mono text-slate-400">Built &amp; Tested Software Capabilities</p>
            </div>
          </div>
          <span className="rounded-full bg-teal-500/15 border border-teal-400/30 px-2.5 py-1 text-[10px] font-mono font-semibold text-teal-300 whitespace-nowrap">
            AIR-GAPPED READY
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-sky-300">Discovery</p>
            <p className="text-xs text-slate-200 font-semibold mt-1">
              6-Lang AST + Binary + 11 AWS Services
            </p>
          </div>
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-indigo-300">Agility</p>
            <p className="text-xs text-slate-200 font-semibold mt-1">
              Fixed-Buffer Friction &amp; CWE-338 Provenance
            </p>
          </div>
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">Migration</p>
            <p className="text-xs text-slate-200 font-semibold mt-1">
              Sandboxed Hybrid PQC (ML-KEM / ML-DSA)
            </p>
          </div>
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">Assurance</p>
            <p className="text-xs text-slate-200 font-semibold mt-1">
              24/7 Red Agent + Qiskit CRQC Modeling
            </p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 right-3 z-20">
        <ReadMoreButton to="/product" label="Explore Platform" />
      </div>
    </div>
  );
}

function ReadMoreButton({ to, label }) {
  return (
    <Link
      to={to}
      className="inline-flex min-h-[40px] items-center gap-1.5 bg-gray-900 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-full whitespace-nowrap no-underline shadow-lg transition-colors"
    >
      {label}
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="flex-shrink-0">
        <path d="M7 17L17 7M17 7H9M17 7V15" />
      </svg>
    </Link>
  );
}
