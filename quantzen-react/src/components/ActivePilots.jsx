import { useEffect, useRef, useState } from "react";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import { QuantZenMark } from "./QuantZenMark";

const INDIGO = "rgba(99,102,241,0.42)";
const SKY = "rgba(186,230,253,0.9)";
const INDIGO_SOLID = "rgba(99,102,241,1)";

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

const readinessTracks = [
  {
    name: "Discovery, CBOM & Agility Engine",
    category: "6-Language AST · Offline Binaries · 11 AWS Services · eBPF",
    summary:
      "Generates CycloneDX CBOMs, detects fixed-buffer PQC overflow friction (/cbom/agility), and classifies private-key custody & CWE-338 PRNG exposure.",
    status: "built",
    icon: "cube",
  },
  {
    name: "Sandboxed PQC Migration & Red Agent",
    category: "bubblewrap Sandbox · OpenSSL 3.5+ · Qiskit · 24/7 AI Agent",
    summary:
      "Simulates hybrid ML-KEM-768 / ML-DSA-65 updates in fail-closed sandboxes, runs IBM Qiskit CRQC resource modeling, and writes SHA-256 audit chains.",
    status: "built",
    icon: "shield",
  },
  {
    name: "Hardware, Firmware & Ecosystem Extensions",
    category: "Device Route v1 · 5-Stage Silicon Co-Design · SI Workbench",
    summary:
      "Partner-scoped RTOS/ELF RAM, flash & 128B MTU profiling, NIST SP 800-90B entropy validation, and semiconductor lifecycle advisory.",
    status: "roadmap",
    icon: "chart",
  },
];

const statusStyles = {
  built: {
    dot: "#10B981",
    text: "#047857",
    bg: "rgba(16,185,129,0.08)",
    label: "Built & Tested",
  },
  roadmap: {
    dot: "#6366F1",
    text: "#4338CA",
    bg: "rgba(99,102,241,0.08)",
    label: "Planned 2027+ / Advisory",
  },
};

const cardThemes = [
  "linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)",
  "linear-gradient(135deg, #0EA5E9 0%, #4F46E5 100%)",
  "linear-gradient(135deg, #64748B 0%, #475569 100%)",
];

function TrackIcon({ type, color }) {
  if (type === "chart") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="6" y="6" width="12" height="12" rx="2" stroke={color} strokeWidth="2" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" stroke={color} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "shield") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 3l8 4.6v8.8L12 21l-8-4.6V7.6L12 3z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 21v-9M20 7.6L12 12 4 7.6" stroke={color} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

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
      { threshold: 0.1, rootMargin: "0px 0px -80px 0px" }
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
        { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach((io) => io && io.disconnect());
  }, [count]);
  return [refs, visible];
}

function ReadinessCard({ innerRef, visible, index, track }) {
  const theme = cardThemes[index % cardThemes.length];
  const status = statusStyles[track.status];

  return (
    <div
      ref={innerRef}
      className="group relative rounded-[22px] bg-white p-6 flex flex-col items-start text-left hover:-translate-y-[3px] hover:shadow-lg transition-transform duration-300"
      style={{
        border: "1px solid rgba(99,102,241,0.12)",
        boxShadow: "0 1px 2px rgba(15,23,42,0.04), 0 10px 26px rgba(99,102,241,0.08)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 0.08}s, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 0.08}s`,
      }}
    >
      <div className="w-full flex items-start justify-between gap-3 mb-5">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{ background: theme, boxShadow: "0 4px 14px rgba(99,102,241,0.25)" }}
        >
          <TrackIcon type={track.icon} color="#ffffff" />
        </div>

        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-[6px] text-[11px] font-semibold whitespace-nowrap"
          style={{ background: status.bg, color: status.text }}
        >
          <span className="relative flex w-[7px] h-[7px]">
            <span className="relative inline-flex rounded-full w-[7px] h-[7px]" style={{ background: status.dot }} />
          </span>
          {status.label}
        </span>
      </div>

      <h3 className="text-[18px] font-bold text-gray-950 leading-snug mb-1.5">{track.name}</h3>
      <p className="font-mono text-[11.5px] text-indigo-600 mb-2.5">{track.category}</p>
      <p className="text-[13.5px] leading-relaxed text-gray-600">{track.summary}</p>
    </div>
  );
}

export default function ActivePilots() {
  const [introRef, introVisible] = useReveal();
  const [cardRefs, cardsVisible] = useRevealList(readinessTracks.length);

  return (
    <Section className="!bg-white relative overflow-hidden">
      <div
        className="pointer-events-none absolute -top-[140px] right-[-120px] w-[520px] h-[360px] max-w-[80vw] rounded-full blur-[100px]"
        style={{ background: `radial-gradient(circle, ${SKY} 0%, ${INDIGO} 55%, transparent 75%)` }}
      />
      <Wrap className="relative">
        <div
          ref={introRef}
          className="flex flex-col items-center text-center mb-12 mx-auto px-4"
          style={{
            opacity: introVisible ? 1 : 0,
            transform: introVisible ? "translateY(0)" : "translateY(14px)",
            transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
          }}
        >
          <SectionLabel>Platform Readiness</SectionLabel>
          <h2 className="max-w-[680px] mx-auto text-[clamp(22px,4vw,32px)] font-bold text-gray-950 leading-snug">
            Clear distinction between{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                backgroundSize: "200% auto",
                animation: "shimmer 3s linear infinite",
              }}
            >
              built capabilities
            </span>{" "}
            and 2027+ extensions.
          </h2>
          <p className="mt-4 max-w-[650px] text-[15.5px] leading-relaxed text-slate-600">
            <QuantZenMark /> separates implemented software engines tested in-house from upcoming
            hardware and partner-triggered expansion tracks-engaging enterprises across banking,
            fintech, and embedded systems via scoped pilots and on-premises onboarding.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6 max-[920px]:grid-cols-1">
          {readinessTracks.map((track, i) => (
            <ReadinessCard
              key={track.name}
              innerRef={(el) => (cardRefs.current[i] = el)}
              visible={cardsVisible[i]}
              index={i}
              track={track}
            />
          ))}
        </div>
      </Wrap>
    </Section>
  );
}
