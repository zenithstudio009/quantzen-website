import { Fragment } from "react";
import { Link } from "react-router-dom";
import {
  FileCode2,
  Binary,
  Lock,
  Cloud,
  KeyRound,
  Cpu,
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  Terminal,
  FileJson,
  BarChart3,
  Link2,
  Boxes,
} from "lucide-react";
import Section from "./Section";
import { QuantZenMark } from "./QuantZenMark";

const FLOW_STEPS = [
  {
    num: "Step 1",
    title: "Source Code AST",
    detail:
      "6-language Tree-sitter AST, /cbom/agility fixed buffers, key custody & CWE-338 PRNG checks.",
    scope: "Built & Tested",
    scopeTone: "emerald",
    icon: FileCode2,
  },
  {
    num: "Step 2",
    title: "Compiled Binaries",
    detail:
      "Offline inspection of .jar, .war, .so, .dll, .exe & ELF binaries for hidden OIDs and certs.",
    scope: "Built & Tested",
    scopeTone: "emerald",
    icon: Binary,
  },
  {
    num: "Step 3",
    title: "TLS & Live Wire",
    detail:
      "Read-only TLS handshake audit plus opt-in Linux eBPF libssl probe for live cipher correlation.",
    scope: "Built & Tested",
    scopeTone: "emerald",
    icon: Lock,
  },
  {
    num: "Step 4",
    title: "Cloud Servers",
    detail:
      "AWS 11-service read-only discovery (KMS, ACM, ALB, EC2, S3, RDS, Lambda); never reads secrets.",
    scope: "Built & Tested",
    scopeTone: "emerald",
    icon: Cloud,
  },
  {
    num: "Step 5",
    title: "HSM & KMS",
    detail:
      "Audits CloudHSM & KMS key specs and rotation state, with graceful intake for on-prem PKCS#11.",
    scope: "Built · HSM Intake",
    scopeTone: "indigo",
    icon: KeyRound,
  },
  {
    num: "Step 6",
    title: "OEM & Chips",
    detail:
      "C/C++ & ELF firmware CBOM runs natively; RTOS/MCU 128B MTU & silicon profiling via pilot.",
    scope: "Built · Pilot Scope",
    scopeTone: "indigo",
    icon: Cpu,
  },
];

const OUTPUT_DELIVERABLES = [
  {
    icon: FileJson,
    title: "CycloneDX 1.6 CBOM",
    desc: "Unified inventory across code, binaries, TLS, cloud & firmware.",
  },
  {
    icon: BarChart3,
    title: "Risk & Qiskit Report",
    desc: "19-framework compliance mapping + Gidney-Ekera CRQC context.",
  },
  {
    icon: Link2,
    title: "SHA-256 Audit Chain",
    desc: "Tamper-evident record of every operator approval & read-only run.",
  },
  {
    icon: Boxes,
    title: "Opt-In Route Sandbox",
    desc: "Human-approved ML-KEM/ML-DSA diffs tested in bubblewrap + OpenSSL 3.5+.",
  },
];

export default function AutonomousDiscoveryFlowchart() {
  return (
    <Section tight className="relative bg-slate-50/75 border-y border-slate-200/80">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-7 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/90 px-3.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-indigo-700 mb-3.5">
            <ShieldCheck size={13} className="text-indigo-600 shrink-0" />
            Autonomous Discovery Workflow
          </span>

          <h2 className="max-w-[820px] text-[27px] sm:text-[34px] font-bold text-slate-950 leading-tight m-0">
            How{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, #4f46e5, #0284c7, #0d9488)",
              }}
            >
              <QuantZenMark /> Executes
            </span>{" "}
            End-to-End Cryptographic Discovery
          </h2>

          <p className="mt-3 max-w-[680px] text-[15px] sm:text-[16px] leading-relaxed text-slate-600">
            A single prompt triggers a context-chained, strict read-only workflow with human
            approval before every connector and zero secret extraction.
          </p>
        </div>

        {/* Trigger Prompt Node */}
        <div className="mx-auto max-w-[920px] rounded-2xl border border-[#1262C5]/40 bg-[#071B35] px-4 sm:px-6 py-4 text-white shadow-[0_10px_28px_rgba(7,27,53,0.14)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start sm:items-center gap-2.5 min-w-0">
              <span className="mt-0.5 sm:mt-0 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1262C5]/40 border border-[#13BCE5]/40 text-[#8DE4FA]">
                <Terminal size={14} />
              </span>
              <p className="text-[13.5px] sm:text-[14.5px] font-medium text-sky-50 leading-snug m-0">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#13BCE5] mr-2">
                  User Prompt:
                </span>
                &ldquo;Discover weak cryptography across my source code, TLS, cloud servers, HSM,
                binaries, OEM/chips&rdquo;
              </p>
            </div>
            <span className="self-start sm:self-center shrink-0 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-emerald-200 whitespace-nowrap">
              Step-by-Step Approval
            </span>
          </div>
        </div>

        {/* Downward Connector */}
        <div className="flex flex-col items-center py-2.5" aria-hidden="true">
          <div className="h-4 w-0.5 bg-indigo-300" />
          <ArrowDown size={16} className="text-indigo-500 -mt-1" />
        </div>

        {/* Landscape Flowchart Row (Horizontal 6-Step Flow) */}
        <p className="lg:hidden mb-2 text-center font-mono text-[11px] text-slate-500">
          ← Swipe landscape flowchart horizontally →
        </p>

        <div
          className="w-full overflow-x-auto pb-2 [-webkit-overflow-scrolling:touch]"
          aria-label="Six-step cryptographic discovery flowchart"
        >
          <div className="flex items-stretch min-w-[1060px] lg:min-w-0 lg:w-full">
            {FLOW_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isLast = idx === FLOW_STEPS.length - 1;
              return (
                <Fragment key={step.num}>
                  <div className="flex flex-1 min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-3.5 xl:p-4 shadow-[0_6px_20px_rgba(15,23,42,0.05)] hover:border-indigo-300 transition-colors">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="rounded-full bg-[#071B35] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#8DE4FA] whitespace-nowrap">
                          {step.num}
                        </span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100">
                          <Icon size={14} />
                        </span>
                      </div>

                      <h3 className="font-disp text-[14.5px] xl:text-[15px] font-bold text-slate-950 leading-snug m-0">
                        {step.title}
                      </h3>

                      <p className="mt-1.5 text-[12px] leading-[1.5] text-slate-600 m-0">
                        {step.detail}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-100">
                      <span
                        className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold ${
                          step.scopeTone === "emerald"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-indigo-50 text-indigo-700 border border-indigo-200"
                        }`}
                      >
                        {step.scope}
                      </span>
                    </div>
                  </div>

                  {!isLast && (
                    <div
                      className="flex shrink-0 items-center justify-center px-1 xl:px-1.5 text-indigo-400"
                      aria-hidden="true"
                    >
                      <ArrowRight size={16} strokeWidth={2.4} />
                    </div>
                  )}
                </Fragment>
              );
            })}
          </div>
        </div>

        {/* Downward Connector into Final Signed Output Strip */}
        <div className="flex flex-col items-center py-2.5" aria-hidden="true">
          <div className="h-4 w-0.5 bg-indigo-300" />
          <ArrowDown size={16} className="text-indigo-500 -mt-1" />
        </div>

        {/* Final Signed Outputs & Opt-In Route Band */}
        <div className="rounded-2xl border border-indigo-200/90 bg-white p-4 sm:p-5 shadow-[0_8px_28px_rgba(79,70,229,0.07)]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-700">
              Final Output · Unified Evidence &amp; Human-Approved Route Handoff
            </span>
            <Link
              to="/product"
              className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-indigo-700 no-underline hover:underline"
            >
              <span>Explore Full Architecture</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {OUTPUT_DELIVERABLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#071B35] text-[#13BCE5]">
                    <Icon size={14} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-slate-950 m-0 leading-snug">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-600 m-0">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
