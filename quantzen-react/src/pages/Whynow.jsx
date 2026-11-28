import { useEffect, useRef, useState } from "react";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import AtomDivider from "../components/AtomDivider";
import { QuantZenMark } from "../components/QuantZenMark";

const INDIGO = "rgba(99,102,241,0.42)";
const SKY = "rgba(186,230,253,0.9)";
const INDIGO_SOLID = "rgba(99,102,241,1)";
const SKY_SOLID = "rgba(56,131,217,1)";

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

function useRevealList(count) {
  const refs = useRef([]);
  const [visible, setVisible] = useState(() => Array(count).fill(false));
  useEffect(() => {
    const observers = refs.current.map((el, i) => {
      if (!el) return null;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible((prev) => {
              const next = [...prev];
              next[i] = true;
              return next;
            });
            io.disconnect();
          }
        },
        { threshold: 0.25, rootMargin: "0px 0px -60px 0px" }
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach((io) => io && io.disconnect());
  }, [count]);
  return [refs, visible];
}

const eyebrowStyle = {
  color: INDIGO_SOLID,
  background: "rgba(99,102,241,0.07)",
  border: "1px solid rgba(99,102,241,0.18)",
};

function SectionLabel({ children }) {
  return (
    <span
      className="inline-flex items-center gap-[7px] text-[11px] font-semibold uppercase tracking-[.14em] rounded-full px-4 py-[6px] mb-5"
      style={eyebrowStyle}
    >
      <span className="w-[5px] h-[5px] rounded-full" style={{ background: INDIGO_SOLID }} />
      {children}
    </span>
  );
}

function Shimmer({ children }) {
  return (
    <span
      className="bg-clip-text text-transparent"
      style={{
        backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
        backgroundSize: "200% auto",
        animation: "shimmer 3s linear infinite",
      }}
    >
      {children}
    </span>
  );
}

const IconBank = (props) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6" />
  </svg>
);
const IconChip = (props) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
  </svg>
);
const IconAlert = (props) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 3l9 16H3L12 3z" strokeLinejoin="round" />
    <path d="M12 10v4" />
    <circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);
const IconClock = (props) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="8" />
    <path d="M12 8v4l3 2" />
  </svg>
);
const IconGauge = (props) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 3a9 9 0 1 0 6.36 15.36" />
    <path d="M12 12l4.2-4.2" />
    <path d="M12 3v3" />
  </svg>
);

const threatStats = [
  {
    fig: "$22.68B",
    cap: "projected global Post-Quantum Cryptography market by 2033 (42.33% CAGR from USD 1.35B in 2025) as regulated industries transition.",
    src: "Grand View Research",
    bg: "#F1ECFF",
    chip: "#E2D7FF",
    text: "#4338CA",
    icon: IconGauge,
  },
  {
    fig: "<10%",
    cap: "of global organizations are prepared for quantum-safe cryptography today, leaving a critical execution gap between awareness and deployed CBOM + PQC.",
    src: "Industry readiness warnings (Oct 2026)",
    bg: "#EAF1FF",
    chip: "#D7E4FF",
    text: "#1E3A8A",
    icon: IconAlert,
  },
  {
    fig: "5-15 yrs",
    cap: "is the typical manual rip-and-replace cycle across PKI, HSMs, APIs, and embedded firmware, longer than 2026-2030 mandates allow.",
    src: "Enterprise migration timelines",
    bg: "#E7FBF6",
    chip: "#D2F5EA",
    text: "#0F766E",
    icon: IconClock,
  },
];

const deadlines = [
  {
    date: "May 25, 2026",
    jur: "India · RBI Q-SAFE",
    hot: true,
    title: "RBI approves Q-SAFE Expert Committee",
    body: "The Reserve Bank of India established the Quantum Secure and Adaptive Financial Ecosystem (Q-SAFE) committee, including CBOM evaluation and financial readiness roadmaps.",
  },
  {
    date: "Sept 11, 2026",
    jur: "India · RBI & NQM",
    hot: true,
    title: "Payment systems quantum-proofing call",
    body: "RBI leadership at Global Fintech Fest underscored that the time has come to quantum-proof India's payment systems, reinforced by India's ₹6,003.65 Cr National Quantum Mission.",
  },
  {
    date: "Oct 27, 2026",
    jur: "USA & Europe",
    hot: true,
    title: "NIST IR 8547 & European PQC roadmaps",
    body: "NIST IR 8547 deprecates RSA and ECC after 2030 across all key sizes; Germany's BSI and the European Roadmap target high-risk system migration by 2030.",
  },
  {
    date: "Jan 1, 2027",
    jur: "United States",
    hot: true,
    title: "NSA CNSA 2.0 procurement gate",
    body: "National Security Systems software, firmware, and hardware acquisition transitions begin CNSA 2.0 readiness gates, alongside France's 2027 security-certification requirement.",
  },
  {
    date: "May 13, 2027",
    jur: "India · DPDP Rules",
    hot: false,
    title: "DPDP Rules 2025 full enforcement",
    body: "Mandatory security safeguards (encryption, key management, cryptographic hygiene) take full effect with statutory penalties up to ₹250 Cr for safeguard failures.",
  },
  {
    date: "Dec 11, 2027",
    jur: "European Union",
    hot: false,
    title: "EU Cyber Resilience Act (CRA) applicability",
    body: "Products with digital elements must meet lifecycle vulnerability management, SBOM/CBOM transparency, and crypto-agility requirements across long device lifetimes.",
  },
  {
    date: "2030-2031",
    jur: "US · EU · UAE",
    hot: false,
    title: "Federal key establishment & signature mandates",
    body: "US high-value assets must adopt PQC for key establishment by Dec 31, 2030 and digital signatures by Dec 31, 2031, aligning with UAE Encryption Policy & EU high-risk deadlines.",
  },
];

const deadlineTheme = {
  near: {
    badge: "linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)",
    ring: "rgba(99,102,241,0.18)",
    chipText: "#4338CA",
  },
  later: {
    badge: "linear-gradient(135deg, #38BFE3 0%, #3B82F6 100%)",
    ring: "rgba(56,131,217,0.18)",
    chipText: "#1D4ED8",
  },
};

export default function WhyNow() {
  const [heroRef, heroVisible] = useReveal();
  const [statsRef, statsVisible] = useReveal();
  const [timelineRef] = useReveal();
  const [deadlineRefs, deadlinesVisible] = useRevealList(deadlines.length);
  const [gapRef, gapVisible] = useReveal();
  const [firstRef, firstVisible] = useReveal();

  return (
    <>
      <PageMeta
        path="/whynow"
        title="Why Now: PQC Compliance Deadlines & HNDL Risk | QuantZen"
        exactTitle={true}
        description="Evidence-based quantum readiness timelines: RBI Q-SAFE, DPDP Rules May 2027, NSA CNSA 2.0, EU Cyber Resilience Act Dec 2027, and NIST IR 8547."
        breadcrumbs={[{ name: "Why Now", path: "/whynow" }]}
      />

      <Section className="!bg-white relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-[160px] left-1/2 -translate-x-1/2 w-[680px] max-[640px]:w-[420px] h-[400px] max-[640px]:h-[280px] rounded-full blur-[100px]"
          style={{ background: `radial-gradient(circle, ${SKY} 0%, ${INDIGO} 55%, transparent 75%)` }}
        />
        <Wrap className="relative">
          <div
            ref={heroRef}
            className="flex flex-col items-center text-center mx-auto"
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(14px)",
              transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
            }}
          >
            <SectionLabel>Evidence-Based Quantum Readiness</SectionLabel>
            <h1 className="max-w-[780px] text-[34px] max-[860px]:text-[27px] max-[420px]:text-[22px] font-bold text-gray-950 leading-snug">
              Regulatory timelines are fixed. <Shimmer>Preparation starts now.</Shimmer>
            </h1>
            <p className="mt-4.5 max-w-[700px] text-lg max-[420px]:text-[15px] text-slate-600 leading-relaxed">
              Rather than relying on speculative countdown clocks, QuantZen™ separates
              verifiable compliance mandates from CRQC hardware forecasts. Sensitive
              banking, payment, and OEM data harvested today must be protected across{" "}
              <span className="font-semibold text-gray-900">
                multi-decade confidentiality horizons and concrete 2026-2031 transition gates.
              </span>
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href="#deadlines"
                className="rounded-full px-6 py-3 max-[420px]:px-4.5 max-[420px]:py-2.5 text-sm max-[420px]:text-[13px] font-semibold text-white transition hover:-translate-y-0.5 no-underline"
                style={{ background: INDIGO_SOLID, boxShadow: "0 10px 26px rgba(99,102,241,0.3)" }}
              >
                See Regulatory Mandates
              </a>
              <a
                href="#gap"
                className="rounded-full px-6 py-3 max-[420px]:px-4.5 max-[420px]:py-2.5 text-sm max-[420px]:text-[13px] font-semibold transition hover:-translate-y-0.5 no-underline"
                style={{ border: "1px solid rgba(99,102,241,0.25)", color: INDIGO_SOLID }}
              >
                See the Execution Gap
              </a>
            </div>
          </div>

          <div
            className="relative max-w-[800px] mx-auto mt-14 rounded-[28px] p-6 sm:p-8 max-[380px]:p-4"
            style={{
              border: "1px solid rgba(99,102,241,0.12)",
              background: "linear-gradient(165deg, rgba(186,230,253,0.14) 0%, #ffffff 40%)",
              boxShadow: "0 1px 2px rgba(15,23,42,0.04), 0 24px 60px rgba(99,102,241,0.1)",
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.6s ease-out 0.15s, transform 0.6s ease-out 0.15s",
            }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <div className="text-[15px] sm:text-base max-[380px]:text-[13px] font-bold text-gray-950 leading-snug">
                Harvest Now, Decrypt Later (HNDL) Confidentiality Overlap
              </div>
              <div
                className="text-[11px] max-[380px]:text-[10px] font-semibold tracking-wide whitespace-nowrap"
                style={{ color: INDIGO_SOLID }}
              >
                MOSCA&rsquo;S RISK EQUATION
              </div>
            </div>

            <div className="relative mt-9 pt-7 pb-8">
              <div className="absolute -top-1 flex -translate-x-1/2 flex-col items-center" style={{ left: "24%" }}>
                <span
                  className="whitespace-nowrap rounded-full px-2.5 py-[3px] text-[10px] sm:text-[10.5px] max-[380px]:text-[9px] max-[380px]:px-2 font-semibold"
                  style={{ background: "rgba(99,102,241,0.1)", color: "#4338CA" }}
                >
                  Migration Lead Time + Compliance Gates
                </span>
              </div>

              <div className="relative flex flex-col gap-2.5">
                <div
                  className="relative z-10 rounded-xl px-4 max-[380px]:px-3 py-2.5 max-[380px]:py-2 text-[12px] sm:text-[13px] max-[380px]:text-[10.5px] font-semibold leading-snug"
                  style={{
                    width: "80%",
                    marginLeft: "4%",
                    background: "rgba(56,131,217,0.14)",
                    border: "1px solid rgba(56,131,217,0.4)",
                    color: "#1D4ED8",
                  }}
                >
                  Financial, KYC &amp; OEM data shelf-life → 10-20+ yrs
                </div>

                <div
                  className="relative z-10 rounded-xl px-4 max-[380px]:px-3 py-2.5 max-[380px]:py-2 text-[12px] sm:text-[13px] max-[380px]:text-[10.5px] font-semibold leading-snug"
                  style={{
                    width: "76%",
                    marginLeft: "24%",
                    background: "rgba(99,102,241,0.14)",
                    border: "1px solid rgba(99,102,241,0.4)",
                    color: "#4338CA",
                  }}
                >
                  CRQC risk modeling + NIST 2030-2031 deprecation
                </div>

                <div
                  className="pointer-events-none absolute inset-y-0 z-0 rounded-xl"
                  style={{
                    left: "24%",
                    width: "60%",
                    borderLeft: `2px dashed ${INDIGO_SOLID}`,
                    background:
                      "repeating-linear-gradient(45deg, rgba(99,102,241,0.22) 0, rgba(99,102,241,0.22) 7px, transparent 7px, transparent 14px)",
                  }}
                />
                <div className="pointer-events-none absolute -top-2 -bottom-2 z-0 w-0.5" style={{ left: "24%", background: INDIGO_SOLID }} />
              </div>

              <div className="mt-3 text-center">
                <span className="text-[11px] sm:text-[11.5px] max-[380px]:text-[9.5px] font-medium" style={{ color: "#4338CA" }}>
                  ↑ Traffic captured today remains exposed when shelf-life exceeds migration + CRQC horizon
                </span>
              </div>
            </div>

            <div className="flex justify-between border-t border-gray-100 pt-3">
              {["2026", "2027", "2030", "2035", "2040", "2045+"].map((yr) => (
                <span key={yr} className="text-[10px] sm:text-[11px] max-[380px]:text-[9px] text-gray-500 font-medium">
                  {yr}
                </span>
              ))}
            </div>
          </div>
        </Wrap>
      </Section>

      <AtomDivider from="#ffffff" to="#ffffff" />

      <Section tight className="!bg-white" id="threat">
        <Wrap>
          <div className="flex flex-col items-center text-center mb-12">
            <SectionLabel>Market &amp; Security Reality</SectionLabel>
            <h2 className="max-w-[760px] text-[34px] max-[860px]:text-[27px] max-[420px]:text-[22px] font-bold text-gray-950 leading-snug">
              Adversaries harvest today. <Shimmer>Manual migration takes too long.</Shimmer>
            </h2>
            <p className="mt-4.5 max-w-[680px] text-lg max-[420px]:text-[15px] text-slate-600 leading-relaxed">
              In addition to active API and key-custody vulnerabilities, financial, telecom,
              and embedded OEM data remains confidential for decades, making cryptographic
              discovery and agility urgent today.
            </p>
          </div>

          <div
            ref={statsRef}
            className="max-w-[900px] mx-auto grid grid-cols-3 gap-6 max-[860px]:grid-cols-1 max-[420px]:gap-4"
          >
            {threatStats.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.fig}
                  className="min-w-0 rounded-[20px] p-6 max-[380px]:p-5 flex flex-col transition-transform duration-300 hover:-translate-y-[2px]"
                  style={{
                    background: s.bg,
                    opacity: statsVisible ? 1 : 0,
                    transform: statsVisible ? "translateY(0)" : "translateY(16px)",
                    transition: `opacity 0.6s ease-out ${i * 0.1}s, transform 0.6s ease-out ${i * 0.1}s, box-shadow 0.3s`,
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4"
                    style={{ background: s.chip, color: s.text }}
                  >
                    <Icon />
                  </div>
                  <div className="text-[34px] sm:text-[38px] font-bold tracking-tight leading-none break-words" style={{ color: s.text }}>
                    {s.fig}
                  </div>
                  <p className="mt-3 text-[13px] leading-[1.65] text-gray-700 break-words">{s.cap}</p>
                  <span
                    className="mt-4 inline-flex w-fit max-w-full items-center rounded-full px-3 py-[4px] text-[10.5px] font-semibold break-words"
                    style={{ background: "rgba(255,255,255,0.65)", color: s.text }}
                  >
                    {s.src}
                  </span>
                </div>
              );
            })}
          </div>
        </Wrap>
      </Section>

      <AtomDivider from="#ffffff" to="#ffffff" />

      <Section className="!bg-white relative overflow-hidden" id="deadlines">
        <div
          className="pointer-events-none absolute top-[5%] right-[-140px] w-[400px] max-[640px]:w-[260px] h-[400px] max-[640px]:h-[260px] rounded-full blur-[110px]"
          style={{ background: `radial-gradient(circle, ${INDIGO} 0%, transparent 70%)` }}
        />
        <Wrap className="relative">
          <div className="flex flex-col items-center text-center mb-12">
            <SectionLabel>Regulatory &amp; Standards Horizon</SectionLabel>
            <h2 className="max-w-[760px] text-[34px] max-[860px]:text-[27px] max-[420px]:text-[22px] font-bold text-gray-950 leading-snug">
              Global <Shimmer>compliance mandates</Shimmer> driving 2026-2031 action.
            </h2>
            <p className="mt-4.5 max-w-[680px] text-lg max-[420px]:text-[15px] text-slate-600 leading-relaxed">
              Verified regulatory frameworks across India, the United States, the European Union,
              and the UAE are establishing enforceable CBOM, cryptographic hygiene, and PQC gates.
            </p>
          </div>

          <div
            ref={timelineRef}
            className="relative max-w-[740px] mx-auto rounded-[28px] p-8 max-[640px]:p-5 max-[380px]:p-4"
            style={{
              border: "1px solid rgba(99,102,241,0.12)",
              background: "linear-gradient(165deg, rgba(186,230,253,0.12) 0%, #ffffff 35%)",
              boxShadow: "0 1px 2px rgba(15,23,42,0.04), 0 24px 60px rgba(99,102,241,0.1)",
            }}
          >
            <div className="absolute left-[49px] top-[40px] bottom-[40px] w-px overflow-hidden max-[640px]:left-[39px] max-[380px]:left-[35px]" style={{ background: "rgba(99,102,241,0.12)" }}>
              <div
                className="w-full"
                style={{
                  height: deadlinesVisible[deadlinesVisible.length - 1] ? "100%" : "0%",
                  background: `linear-gradient(180deg, ${INDIGO_SOLID}, ${INDIGO_SOLID} 45%, ${SKY_SOLID})`,
                  transition: "height 1.4s cubic-bezier(0.16,1,0.3,1) 0.2s",
                }}
              />
            </div>

            <div className="relative">
              {deadlines.map((ev, i) => {
                const theme = ev.hot ? deadlineTheme.near : deadlineTheme.later;
                const visible = deadlinesVisible[i];
                return (
                  <div
                    key={ev.date + ev.title}
                    ref={(el) => (deadlineRefs.current[i] = el)}
                    className="relative flex min-w-0 gap-4 sm:gap-5 max-[380px]:gap-3 pb-9 last:pb-0"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? "translateX(0)" : "translateX(-24px)",
                      transition: "opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)",
                    }}
                  >
                    <div
                      className="relative z-10 shrink-0 w-11 h-11 max-[380px]:w-9 max-[380px]:h-9 rounded-full flex items-center justify-center"
                      style={{
                        background: theme.badge,
                        boxShadow: visible ? `0 0 0 6px ${theme.ring}` : `0 0 0 0px ${theme.ring}`,
                        transition: "box-shadow 0.5s ease-out 0.15s",
                      }}
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-white/90" />
                    </div>
                    <div
                      className="flex-1 min-w-0 rounded-2xl bg-white p-5 max-[380px]:p-4"
                      style={{
                        border: "1px solid rgba(99,102,241,0.1)",
                        boxShadow: "0 1px 2px rgba(15,23,42,0.04), 0 8px 22px rgba(15,23,42,0.05)",
                      }}
                    >
                      <div className="flex flex-wrap items-start gap-2 mb-1.5">
                        <span
                          className="inline-flex shrink-0 items-center rounded-full px-2.5 py-[3px] text-[10.5px] font-semibold whitespace-nowrap"
                          style={{ background: "rgba(99,102,241,0.08)", color: theme.chipText }}
                        >
                          {ev.date}
                        </span>
                        <h3 className="min-w-0 flex-1 text-[15px] max-[380px]:text-[14px] font-bold text-gray-950 leading-snug break-words">
                          <span style={{ color: theme.chipText }}>{ev.jur}</span> · {ev.title}
                        </h3>
                      </div>
                      <p className="text-[13.5px] max-[380px]:text-[12.5px] text-gray-600 leading-[1.65] break-words">{ev.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Wrap>
      </Section>

      <AtomDivider from="#ffffff" to="#ffffff" />

      <Section className="!bg-white relative overflow-hidden" id="gap">
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(100deg, #ffffff 0%, #ffffff 55%, ${SKY} 82%, ${INDIGO} 100%)` }}
        />
        <Wrap className="relative">
          <div className="flex flex-col items-center text-center mb-12">
            <SectionLabel>Execution Gap</SectionLabel>
            <h2 className="max-w-[760px] text-[34px] max-[860px]:text-[27px] max-[420px]:text-[22px] font-bold text-gray-950 leading-snug">
              Why PKI scanners alone <Shimmer>miss the real blockers.</Shimmer>
            </h2>
          </div>

          <div ref={gapRef} className="max-w-[780px] mx-auto grid grid-cols-2 gap-6 max-[640px]:grid-cols-1 max-[420px]:gap-4">
            <div
              className="min-w-0 rounded-[22px] bg-white p-6 sm:p-8 max-[380px]:p-5"
              style={{
                border: "1px solid rgba(99,102,241,0.12)",
                boxShadow: "0 1px 3px rgba(15,23,42,0.06), 0 10px 28px rgba(99,102,241,0.08)",
                opacity: gapVisible ? 1 : 0,
                transform: gapVisible ? "translateY(0)" : "translateY(16px)",
                transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
              }}
            >
              <div className="text-[11px] font-semibold uppercase tracking-[.14em] text-gray-500">Conventional Scanning</div>
              <div className="mt-3 text-[26px] sm:text-[32px] font-bold tracking-tight leading-tight" style={{ color: INDIGO_SOLID }}>
                Surface-Level Certs
              </div>
              <p className="mt-4 text-[14px] sm:text-[15px] text-gray-600 leading-relaxed break-words">
                External certificate tools miss hardcoded private keys, weak PRNGs (CWE-338),
                and fixed-size buffers inside applications and compiled firmware binaries.
              </p>
            </div>

            <div
              className="min-w-0 rounded-[22px] p-6 sm:p-8 max-[380px]:p-5 text-white"
              style={{
                background: "linear-gradient(135deg, #6366F1 0%, #4338CA 100%)",
                boxShadow: "0 10px 30px rgba(99,102,241,0.35)",
                opacity: gapVisible ? 1 : 0,
                transform: gapVisible ? "translateY(0)" : "translateY(16px)",
                transition: "opacity 0.6s ease-out 0.12s, transform 0.6s ease-out 0.12s",
              }}
            >
              <div className="text-[11px] font-semibold uppercase tracking-[.14em] text-indigo-200"><QuantZenMark tmClassName="text-sky-200" /> Platform</div>
              <div className="mt-3 text-[26px] sm:text-[32px] font-bold tracking-tight leading-tight text-white">
                Verify → Route → Prove
              </div>
              <p className="mt-4 text-[14px] sm:text-[15px] text-indigo-100/90 leading-relaxed break-words">
                6-language AST, offline binaries, 11-service AWS custody, sandboxed PQC patches,
                and 24/7 autonomous Red-Team proof, running privately inside your environment.
              </p>
            </div>
          </div>
        </Wrap>
      </Section>

      <AtomDivider from="#ffffff" to="#ffffff" />

      <Section tight className="!bg-white" id="who-goes-first">
        <Wrap>
          <div className="flex flex-col items-center text-center mb-12">
            <SectionLabel>Priority Sectors</SectionLabel>
            <h2 className="max-w-[760px] text-[34px] max-[860px]:text-[27px] max-[420px]:text-[22px] font-bold text-gray-950 leading-snug">
              Regulated finance and <Shimmer>long-lifecycle OEMs</Shimmer> lead transition.
            </h2>
            <p className="mt-4.5 max-w-[680px] text-lg max-[420px]:text-[15px] text-slate-600 leading-relaxed">
              Banking platforms face RBI Q-SAFE and DPDP Rules scrutiny, while embedded
              and IoT manufacturers must prepare firmware ahead of EU CRA and CNSA 2.0.
            </p>
          </div>

          <div ref={firstRef} className="max-w-[840px] mx-auto grid grid-cols-2 gap-7 max-[860px]:grid-cols-1 max-[420px]:gap-4">
            {[
              {
                Icon: IconBank,
                iconBg: "linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)",
                title: "Banking & Fintech Platforms",
                body: "Core banking (including air-gapped branches), UPI/payment gateways, mobile apps, and CloudHSM/KMS estates addressing RBI Q-SAFE, DPDP Rules (May 2027), SEBI-CSCRF, and DORA.",
              },
              {
                Icon: IconChip,
                iconBg: "linear-gradient(135deg, #0EA5E9 0%, #3B82F6 100%)",
                title: "Embedded Systems & IoT OEMs",
                body: "C/C++ firmware and binary CBOM, fixed-buffer overflow scoring, weak PRNG detection, and partner-scoped Device Route sizing ahead of EU CRA (Dec 2027) and CNSA 2.0 (Jan 2027).",
              },
            ].map((c, i) => (
              <div
                key={c.title}
                className="min-w-0 rounded-[20px] p-6 sm:p-7 max-[380px]:p-5 bg-white transition-transform duration-300 hover:-translate-y-[3px]"
                style={{
                  border: "1px solid rgba(99,102,241,0.12)",
                  boxShadow: "0 1px 3px rgba(15,23,42,0.06), 0 10px 28px rgba(99,102,241,0.08)",
                  opacity: firstVisible ? 1 : 0,
                  transform: firstVisible ? "translateY(0)" : "translateY(16px)",
                  transition: `opacity 0.6s ease-out ${i * 0.12}s, transform 0.6s ease-out ${i * 0.12}s`,
                }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white"
                  style={{ background: c.iconBg, boxShadow: "0 4px 14px rgba(99,102,241,0.3)" }}
                >
                  <c.Icon />
                </div>
                <h3 className="mt-4 font-bold text-[19px] text-gray-950 break-words">{c.title}</h3>
                <p className="mt-2 text-[14.5px] text-gray-600 leading-relaxed break-words">{c.body}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </Section>

      <AtomDivider from="#ffffff" to="#ffffff" />
    </>
  );
}
