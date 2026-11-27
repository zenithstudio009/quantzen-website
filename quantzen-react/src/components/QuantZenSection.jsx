import Section from "./Section";
import Wrap from "./Wrap";
import Card from "./Card";
import { ShieldCheck, RefreshCw, SearchCode, Landmark, Bot } from "lucide-react";
import { QuantZenMark } from "./QuantZenMark";

const keyPoints = [
  {
    icon: <SearchCode size={17} />,
    title: "6-Language CBOM & Discovery",
    body: "Maps cryptography across C/C++, Java, Kotlin, Go, Python, and JS/TS source, compiled binaries, 11 AWS services, and live Linux eBPF libssl traffic.",
  },
  {
    icon: <RefreshCw size={17} />,
    title: "Fixed-Buffer Agility & Migration",
    body: "Pinpoints fixed byte buffers and key-custody risks, then simulates hybrid ML-KEM, ML-DSA, and SLH-DSA upgrades inside a fail-closed bubblewrap sandbox.",
  },
  {
    icon: <Bot size={17} />,
    title: "Autonomous AI Red Agent",
    body: "SSRF-safe multi-turn security agent continuously tests APIs and endpoints, pairing deterministic checks with encrypted hub integrations.",
  },
  {
    icon: <Landmark size={17} />,
    title: "Air-Gapped & On-Premises Sovereignty",
    body: "Operates entirely inside client-controlled environments—ideal for offline banking setups and isolated OEM build pipelines with zero secret leakage.",
  },
  {
    icon: <ShieldCheck size={17} />,
    title: "Verifiable Compliance Evidence",
    body: "Generates SHA-256 chained audit logs and evidence packs mapped across 19 regulatory catalogs including RBI IT Governance, CNSA 2.0, NIST PQC, and DPDP.",
  },
];

export default function QuantZenSection() {
  return (
    <Section className="relative overflow-hidden bg-white">
      <div
        className="pointer-events-none absolute right-1/2 top-0 h-[420px] w-[820px] translate-x-1/2 -translate-y-1/3 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(99,102,241,0.16), rgba(186,230,253,0.22), transparent)",
        }}
      />
      <Wrap className="relative">
        <div className="mb-14 flex flex-col items-center text-center">
          <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-indigo-500">
            Introducing <QuantZenMark />
          </span>
          <h2 className="mt-3.5 max-w-[760px] text-[34px] font-bold text-slate-900 max-[860px]:text-[27px]">
            Verify → Route →{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                backgroundSize: "200% auto",
                animation: "shimmer 3s linear infinite",
              }}
            >
              Prove
            </span>{" "}
            in one sovereign platform
          </h2>
          <p className="mt-4.5 max-w-[660px] text-lg leading-relaxed text-gray-600">
            <QuantZenMark /> combines cryptographic intelligence, crypto-agile migration routing,
            and continuous compliance proof—without requiring enterprises to rip-and-replace
            existing applications or legacy infrastructure.
          </p>
        </div>

        <div className="mx-auto mb-16 flex max-w-[820px] items-center justify-center gap-3 max-[640px]:flex-col max-[640px]:gap-5">
          {[
            { label: "01 · Verify", sub: "AST, Binaries, AWS & CBOM", dim: true },
            { label: "02 · Route", sub: "Sandboxed PQC & Agility", dim: false },
            { label: "03 · Prove", sub: "Red Agent & SHA-256 Audit", dim: true },
          ].map((step, i, arr) => (
            <div key={step.label} className="flex items-center gap-3 max-[640px]:flex-col">
              <div
                className={`flex min-h-[86px] w-[200px] flex-col items-center justify-center rounded-2xl border px-3 py-3 text-center leading-snug ${
                  step.dim
                    ? "border-slate-200 bg-slate-50 text-slate-800"
                    : "border-indigo-200 bg-gradient-to-br from-indigo-50 to-sky-50 text-indigo-700 shadow-[0_4px_18px_rgba(99,102,241,0.14)]"
                }`}
              >
                {!step.dim && (
                  <span className="mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500 text-white">
                    <ShieldCheck size={13} />
                  </span>
                )}
                <span className="text-[13px] font-bold">{step.label}</span>
                <span className="mt-0.5 text-[11px] font-medium text-slate-500">{step.sub}</span>
              </div>
              {i < arr.length - 1 && (
                <div className="relative h-[2px] w-10 overflow-hidden rounded-full bg-slate-200 max-[640px]:h-8 max-[640px]:w-[2px]">
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, #6366f1, transparent)",
                      backgroundSize: "200% 100%",
                      animation: "flow 1.8s linear infinite",
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mb-6 flex items-center gap-3 max-[860px]:justify-center">
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-indigo-500">
            Why QuantNexus &amp; <QuantZenMark />
          </span>
          <span className="h-px flex-1 bg-slate-200 max-[860px]:hidden" />
        </div>

        <div className="grid grid-cols-3 gap-5 max-[860px]:grid-cols-1">
          {keyPoints.slice(0, 3).map((c, i) => (
            <Card
              key={c.title}
              title={c.title}
              icon={c.icon}
              className="border-slate-200/80 bg-white shadow-[0_4px_18px_rgba(99,102,241,0.08)] opacity-0 transition-shadow [animation:fadeUp_0.6s_ease_forwards] hover:shadow-[0_8px_28px_rgba(99,102,241,0.14)]"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <p>{c.body}</p>
            </Card>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-5 max-[860px]:grid-cols-1">
          {keyPoints.slice(3).map((c, i) => (
            <Card
              key={c.title}
              title={c.title}
              icon={c.icon}
              className="border-slate-200/80 bg-white shadow-[0_4px_18px_rgba(99,102,241,0.08)] opacity-0 transition-shadow [animation:fadeUp_0.6s_ease_forwards] hover:shadow-[0_8px_28px_rgba(99,102,241,0.14)]"
              style={{ animationDelay: `${(i + 3) * 0.1}s` }}
            >
              <p>{c.body}</p>
            </Card>
          ))}
        </div>
      </Wrap>

      <style>{`
        @keyframes flow {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </Section>
  );
}
