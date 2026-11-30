import { Fragment, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FileCode2,
  Binary,
  Lock,
  Cloud,
  KeyRound,
  Cpu,
  Terminal,
  FileJson,
  BarChart3,
  Link2,
  Boxes,
  ArrowRight,
} from "lucide-react";
import Section from "./Section";
import { QuantZenMark } from "./QuantZenMark";

const PIPELINE_STEPS = [
  {
    id: "source_ast",
    num: "01",
    stepTag: "Step 1",
    title: "Source Code AST",
    detail: "6-lang AST · /cbom/agility · CWE-338 PRNG",
    label: "Local & read-only",
    highlight: true,
    icon: FileCode2,
  },
  {
    id: "binary_inspect",
    num: "02",
    stepTag: "Step 2",
    title: "Compiled Binaries",
    detail: ".jar · .so · .dll · .exe · ELF OIDs & certs",
    label: "Offline binary scan",
    highlight: false,
    icon: Binary,
  },
  {
    id: "tls_wire",
    num: "03",
    stepTag: "Step 3",
    title: "TLS & Live Wire",
    detail: "TLS handshakes · opt-in Linux eBPF libssl",
    label: "Cipher correlation",
    highlight: true,
    icon: Lock,
  },
  {
    id: "cloud_aws",
    num: "04",
    stepTag: "Step 4",
    title: "Cloud Servers",
    detail: "AWS 11 services · zero secret reads",
    label: "Read-only metadata",
    highlight: false,
    icon: Cloud,
  },
  {
    id: "hsm_kms",
    num: "05",
    stepTag: "Step 5",
    title: "HSM & KMS",
    detail: "CloudHSM & KMS keys · PKCS#11 intake",
    label: "Built · HSM intake",
    highlight: true,
    icon: KeyRound,
  },
  {
    id: "oem_firmware",
    num: "06",
    stepTag: "Step 6",
    title: "OEM & Chips",
    detail: "C/C++ & ELF CBOM · Device Route pilot",
    label: "Built · Pilot scope",
    highlight: true,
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
    desc: "19-framework catalog + Gidney-Ekera CRQC prioritization.",
  },
  {
    icon: Link2,
    title: "SHA-256 Audit Chain",
    desc: "Tamper-evident hash chain of every step approval & scan.",
  },
  {
    icon: Boxes,
    title: "Opt-In Route Sandbox",
    desc: "ML-KEM/ML-DSA diffs tested in bubblewrap + OpenSSL 3.5+.",
  },
];

export default function AutonomousDiscoveryFlowchart() {
  const promptRef = useRef(null);
  const topLineRef = useRef(null);
  const topDotRef = useRef(null);
  const stepRefs = useRef([]);
  const hLineRefs = useRef([]);
  const hDotRefs = useRef([]);
  const botLineRef = useRef(null);
  const botDotRef = useRef(null);
  const outRef = useRef(null);

  useEffect(() => {
    const HOLD = 460;
    const TRAVEL = 420;
    const PAUSE = 1100;
    let cancelled = false;
    const timers = [];

    function schedule(fn, ms) {
      const id = setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
      return id;
    }

    function clearAll() {
      promptRef.current?.classList.remove("lit");
      topLineRef.current?.classList.remove("lit");
      topDotRef.current?.classList.remove("run");
      stepRefs.current.forEach((el) => el?.classList.remove("lit"));
      hLineRefs.current.forEach((el) => el?.classList.remove("lit"));
      hDotRefs.current.forEach((el) => el?.classList.remove("run"));
      botLineRef.current?.classList.remove("lit");
      botDotRef.current?.classList.remove("run");
      outRef.current?.classList.remove("lit");
    }

    function lightStep(i) {
      stepRefs.current[i]?.classList.add("lit");
      if (i < PIPELINE_STEPS.length - 1) {
        schedule(() => {
          hLineRefs.current[i]?.classList.add("lit");
          hDotRefs.current[i]?.classList.add("run");
          schedule(() => lightStep(i + 1), TRAVEL);
        }, HOLD);
      } else {
        schedule(() => {
          botLineRef.current?.classList.add("lit");
          botDotRef.current?.classList.add("run");
          schedule(() => {
            outRef.current?.classList.add("lit");
            schedule(() => {
              clearAll();
              schedule(runSequence, 250);
            }, PAUSE);
          }, TRAVEL);
        }, HOLD);
      }
    }

    function runSequence() {
      promptRef.current?.classList.add("lit");
      schedule(() => {
        topLineRef.current?.classList.add("lit");
        topDotRef.current?.classList.add("run");
        schedule(() => lightStep(0), TRAVEL);
      }, HOLD);
    }

    schedule(runSequence, 450);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <Section tight className="bg-white">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
        <div className="qzp-wrap">
          {/* Ambient Animated Radial Blobs (Matching End-to-End Platform Pipeline) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(109,94,245,0.11) 0%, transparent 70%)",
              animation: "qzpBlob 4.5s ease-in-out infinite",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-14 -bottom-14 h-56 w-56 rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(34,211,238,0.09) 0%, transparent 70%)",
              animation: "qzpBlob 5.5s ease-in-out infinite reverse",
            }}
          />

          <p className="qzp-eyebrow">End-to-End Autonomous Discovery Pipeline</p>

          <div className="relative z-10 mb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-3">
            <div>
              <h2 className="font-disp text-[25px] sm:text-[32px] font-bold tracking-[-0.02em] text-[#161B33] leading-tight m-0">
                How{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #4f46e5, #0284c7, #0d9488)",
                  }}
                >
                  <QuantZenMark /> Executes
                </span>{" "}
                Multi-Domain Discovery
              </h2>
              <p className="mt-2 max-w-[700px] text-[14.5px] sm:text-[15.5px] leading-relaxed text-slate-600 m-0">
                Each connector flows in dependency order with strict read-only guardrails,
                step-by-step approval, and zero secret extraction.
              </p>
            </div>
            <Link
              to="/product"
              className="inline-flex items-center gap-1.5 self-start lg:self-auto shrink-0 rounded-full border border-indigo-200/80 bg-white px-4 py-2 text-[12.5px] font-semibold text-[#4338CA] no-underline shadow-sm hover:border-[#6D5EF5] transition-colors"
            >
              <span>Inspect Verify → Route → Prove</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Stage 00: User Prompt Node */}
          <div className="relative z-10 mx-auto max-w-[920px]">
            <div ref={promptRef} className="qzp-node highlight px-4 sm:px-5 py-3.5 sm:py-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="qzp-icon">
                    <Terminal size={18} color="#4B4FDB" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#6D5EF5]">
                        00 · Trigger Prompt
                      </span>
                      <span className="qzp-badge">Strict Step Approval</span>
                    </div>
                    <p className="mt-1 text-[13.5px] sm:text-[14.5px] font-semibold text-[#161B33] leading-snug m-0">
                      &ldquo;Discover weak cryptography across my source code, TLS, cloud servers,
                      HSM, binaries, OEM/chips&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vertical Energized Connector */}
          <div className="qzp-conn-v relative z-10" aria-hidden="true">
            <div ref={topLineRef} className="qzp-line-v" />
            <div ref={topDotRef} className="qzp-dot-v" />
          </div>

          {/* Mobile Swipe Hint */}
          <p className="relative z-10 lg:hidden mb-2 text-center font-mono text-[11px] text-[#6D5EF5]">
            ← Swipe landscape pipeline horizontally →
          </p>

          {/* Landscape Flowchart Row (Step 1 -> Step 6 with Traveling Dot Animation) */}
          <div
            className="relative z-10 w-full overflow-x-auto pb-2 [-webkit-overflow-scrolling:touch]"
            aria-label="Landscape six-step discovery pipeline flowchart"
          >
            <div className="flex items-stretch min-w-[1080px] lg:min-w-0 lg:w-full">
              {PIPELINE_STEPS.map((step, i) => {
                const Icon = step.icon;
                const isLast = i === PIPELINE_STEPS.length - 1;
                return (
                  <Fragment key={step.id}>
                    <div
                      ref={(el) => (stepRefs.current[i] = el)}
                      className={`qzp-node flex-1 min-w-0 p-3.5 ${step.highlight ? " highlight" : ""}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1.5 mb-2.5">
                          <span className="font-mono text-[10px] font-bold tracking-[0.06em] text-[#6D5EF5] whitespace-nowrap">
                            {step.num} · {step.stepTag.toUpperCase()}
                          </span>
                          <span className="qzp-badge">QuantZen™</span>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <div className="qzp-icon">
                            <Icon
                              size={18}
                              color={step.highlight ? "#4B4FDB" : "#475569"}
                              aria-hidden="true"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="text-[13.5px] xl:text-[14px] font-bold text-[#161B33] leading-snug m-0">
                              {step.title}
                            </h3>
                            <p className="mt-1 font-mono text-[10.5px] leading-[1.42] text-[#64748B] [overflow-wrap:anywhere] m-0">
                              {step.detail}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-200/70">
                        <span className={`qzp-caption ${step.highlight ? "highlight" : "neutral"}`}>
                          {step.label}
                        </span>
                      </div>
                    </div>

                    {!isLast && (
                      <div className="qzp-conn-h" aria-hidden="true">
                        <div ref={(el) => (hLineRefs.current[i] = el)} className="qzp-line-h" />
                        <div ref={(el) => (hDotRefs.current[i] = el)} className="qzp-dot-h" />
                      </div>
                    )}
                  </Fragment>
                );
              })}
            </div>
          </div>

          {/* Vertical Energized Connector to Final Deliverables */}
          <div className="qzp-conn-v relative z-10" aria-hidden="true">
            <div ref={botLineRef} className="qzp-line-v" />
            <div ref={botDotRef} className="qzp-dot-v" />
          </div>

          {/* Stage 07: Unified Evidence & Route Output Node */}
          <div ref={outRef} className="qzp-node highlight relative z-10 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#6D5EF5]">
                  07 · Signed Verify &amp; Prove Output
                </span>
                <span className="qzp-badge">Human-Approved Route</span>
              </div>
              <span className="qzp-caption highlight">4 Signed Artifacts · 0 Prod Mutations</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {OUTPUT_DELIVERABLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-2.5 rounded-xl border border-[#E9EAF3] bg-white p-3"
                  >
                    <div className="qzp-icon">
                      <Icon size={16} color="#4B4FDB" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold text-[#161B33] m-0 leading-snug">
                        {item.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[10.5px] leading-relaxed text-[#64748B] m-0">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
