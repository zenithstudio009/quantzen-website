import { useEffect, useRef, useState } from "react";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import CtaBand from "../components/CtaBand";
import { useCases } from "../data/useCases";
import {
  Landmark,
  Cpu,
  Handshake,
  Cloud,
  Fingerprint,
  RadioTower,
  CircuitBoard,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const TAG_STYLE = {
  "BFSI & PAYMENTS": { Icon: Landmark, accent: "#6366f1" },
  "EMBEDDED & IOT": { Icon: Cpu, accent: "#0ea5e9" },
  "PARTNERS & SI": { Icon: Handshake, accent: "#4f46e5" },
  CLOUD: { Icon: Cloud, accent: "#6366f1" },
  "ENTERPRISE & IDENTITY": { Icon: Fingerprint, accent: "#4f46e5" },
  TELECOM: { Icon: RadioTower, accent: "#0ea5e9" },
  SEMICONDUCTOR: { Icon: CircuitBoard, accent: "#6366f1" },
  "CRITICAL INFRA": { Icon: ShieldCheck, accent: "#0ea5e9" },
};
const DEFAULT_STYLE = { Icon: ShieldCheck, accent: "#6366f1" };

function UseCaseCard({ u, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const { Icon, accent } = TAG_STYLE[u.tag] || DEFAULT_STYLE;

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="use-case-card group relative rounded-2xl p-[1px] transition-all duration-500 ease-out hover:-translate-y-1.5"
      style={{
        background: "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(186,230,253,0.55))",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(18px)",
        transitionProperty: "opacity, transform, box-shadow",
        transitionDelay: visible ? `${(index % 2) * 90}ms` : "0ms",
      }}
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 blur-[2px] transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: "linear-gradient(135deg, rgba(99,102,241,0.55), rgba(125,211,252,0.55))",
        }}
      />

      <div className="relative h-full overflow-hidden rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-shadow duration-500 group-hover:shadow-[0_20px_45px_-18px_rgba(99,102,241,0.45)]">
        <div
          className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-70"
          style={{ background: accent }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 rounded-t-2xl opacity-60"
          style={{
            background: "linear-gradient(180deg, rgba(186,230,253,0.35), rgba(255,255,255,0))",
          }}
        />

        <div className="relative">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${accent}, rgba(125,211,252,0.9))`,
                }}
              >
                <Icon className="h-5 w-5 text-white" strokeWidth={2} />
              </div>
              <div>
                <h2 className="text-lg font-semibold leading-tight text-slate-900">{u.title}</h2>
                <span className="mt-1 inline-block font-mono text-[10.5px] font-semibold text-emerald-700">
                  {u.availability}
                </span>
              </div>
            </div>

            <span
              className="shrink-0 rounded-[5px] px-[7px] py-0.5 font-mono text-[10.5px] font-medium"
              style={{
                color: "rgb(79,70,229)",
                background: "rgba(99,102,241,0.08)",
                border: "1px solid rgba(99,102,241,0.3)",
              }}
            >
              {u.tag}
            </span>
          </div>

          <div className="relative flex flex-col gap-3.5 pl-5">
            <div
              className="absolute bottom-3 left-[5px] top-1.5 w-px"
              style={{
                background: "linear-gradient(180deg, rgba(99,102,241,0.35), rgba(125,211,252,0.35))",
              }}
            />

            <div className="relative">
              <span
                className="absolute -left-5 top-1 h-2.5 w-2.5 rounded-full border-2 border-white shadow-sm"
                style={{ background: "#94a3b8" }}
              />
              <div className="mb-1 font-mono text-[11px] tracking-[0.1em] text-slate-500 uppercase">
                The problem
              </div>
              <p className="text-[13.8px] leading-relaxed text-slate-600">{u.problem}</p>
            </div>

            <div className="relative">
              <span
                className="absolute -left-5 top-1 h-2.5 w-2.5 rounded-full border-2 border-white shadow-sm"
                style={{ background: "#38bdf8" }}
              />
              <div className="mb-1 font-mono text-[11px] tracking-[0.1em] text-slate-500 uppercase">
                Why quantum &amp; agility matter
              </div>
              <p className="text-[13.8px] leading-relaxed text-slate-600">{u.whyQuantum}</p>
            </div>

            <div className="relative">
              <span
                className="absolute -left-5 top-1 h-2.5 w-2.5 rounded-full border-2 border-white shadow-sm"
                style={{ background: "#6366f1" }}
              />
              <div
                className="rounded-xl p-3.5 transition-colors duration-500 group-hover:bg-indigo-50/60"
                style={{
                  background: "linear-gradient(135deg, rgba(99,102,241,0.06), rgba(186,230,253,0.15))",
                  border: "1px solid rgba(99,102,241,0.15)",
                }}
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-[0.1em] text-indigo-700 uppercase font-semibold">
                    How QuantZen™ helps
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-indigo-400 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </div>
                <p className="text-[13.8px] leading-relaxed text-slate-700">{u.howWeHelp}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UseCases() {
  const isOdd = useCases.length % 2 !== 0;

  return (
    <>
      <PageMeta
        path="/use-cases"
        title="Post-Quantum Cybersecurity Use Cases by Sector | QuantZen"
        exactTitle={true}
        description="Industry applications of QuantZen across banking & fintech, embedded IoT OEMs, cloud platforms, telecom, semiconductor advisory, and critical infrastructure."
        breadcrumbs={[{ name: "Use Cases", path: "/use-cases" }]}
      />

      <Section className="bg-white">
        <Wrap>
          <div className="flex flex-col items-center text-center">
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-indigo-500">
              Sector Coverage &amp; Scope
            </span>
            <h1 className="mt-3.5 max-w-[780px] text-[34px] font-bold text-slate-900 max-[860px]:text-[27px]">
              Built for{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                  backgroundSize: "200% auto",
                  animation: "shimmer 3s linear infinite",
                }}
              >
                critical systems
              </span>{" "}
              from banking to silicon.
            </h1>
            <p className="mt-4.5 max-w-[700px] text-lg text-slate-600">
              One unified Verify → Route → Prove architecture covering active software
              capabilities today alongside clearly scoped 2027+ firmware and semiconductor
              advisory tracks.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-5 max-[860px]:grid-cols-1 mb-16">
            {useCases.map((u, i) => {
              const isLastOdd = isOdd && i === useCases.length - 1;
              if (isLastOdd) {
                return (
                  <div key={u.title} className="col-span-2 flex justify-center max-[860px]:col-span-1">
                    <div className="w-full max-w-[calc(50%-10px)] max-[860px]:max-w-full">
                      <UseCaseCard u={u} index={i} />
                    </div>
                  </div>
                );
              }
              return <UseCaseCard key={u.title} u={u} index={i} />;
            })}
          </div>

          <CtaBand
            eyebrow="Sector Evaluation"
            heading="Plan a scoped pilot for your environment."
            body="Share your banking, fintech, cloud, or embedded firmware goals and we will map a private perimeter pilot."
            ctaLabel="Request a Demo →"
          />
        </Wrap>
      </Section>
    </>
  );
}
