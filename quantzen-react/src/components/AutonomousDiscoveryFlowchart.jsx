import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Terminal,
  GitBranch,
  UserCheck,
  Play,
  KeyRound,
  SkipForward,
  Layers,
  FileCheck2,
  ShieldAlert,
  Boxes,
  CheckCircle2,
  LogOut,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import Section from "./Section";
import { QuantZenMark } from "./QuantZenMark";

const CONNECTOR_QUEUE = [
  "01 Source Code AST",
  "02 Binaries",
  "03 TLS & eBPF",
  "04 Cloud (AWS)",
  "05 HSM / KMS",
  "06 OEM / Chips",
];

const MOBILE_STATIC_STATES = [
  {
    step: "01 · PromptReceived",
    detail: "Parse natural-language prompt and lock scope inside your private perimeter.",
  },
  {
    step: "02 · PlanGenerated",
    detail: "Build a context-chained discovery plan and queue connectors (Step 1 to 6) in dependency order.",
  },
  {
    step: "03 · AwaitingStepApproval",
    detail: "Pause at each connector for strict human approval, skip, or fallback handling.",
  },
  {
    step: "Branches A & B · CredentialPrompt / StepSkipped",
    detail: "If unconfigured, link Fernet vault credentials or attach an offline ELF/config, or skip non-blocking with audit logging.",
  },
  {
    step: "04 · StepRunning",
    detail: "Execute the approved read-only scanner using upstream endpoints, ARNs, and keys with zero secret reads.",
  },
  {
    step: "05 · ContextMerged (Loop Step 1 to 6)",
    detail: "Stream non-blocking Critical alerts, append SHA-256 digest, and loop back to State 03 until the final step completes.",
  },
  {
    step: "06 · ArtifactsSigned",
    detail: "Deliver 4 signed artifacts: CycloneDX 1.6 CBOM, Qiskit Risk Report, SHA-256 Audit Receipt, and Remediation Plan.",
  },
  {
    step: "07 · AwaitingRouteApproval",
    detail: "Choose either Discovery-Only Export or opt in to sandboxed remediation testing.",
  },
  {
    step: "08 -> 09 · BubblewrapSimulate -> PatchReviewReady",
    detail: "Run /code-simulate ML-KEM / ML-DSA diffs verified with OpenSSL 3.5+ in --unshare-net sandbox (0 production mutations).",
  },
];

function StateNode({
  innerRef,
  indexLabel,
  title,
  subtitle,
  caption,
  badge,
  highlight = false,
  icon: Icon,
  style,
}) {
  return (
    <div
      ref={innerRef}
      style={style}
      className={`qzp-node p-3 ${highlight ? "highlight" : ""}`}
    >
      <div>
        <div className="flex items-center justify-between gap-1.5 mb-1.5">
          <span className="font-mono text-[9.5px] font-bold tracking-[0.06em] text-[#6D5EF5] whitespace-nowrap">
            {indexLabel}
          </span>
          {badge && <span className="qzp-badge">{badge}</span>}
        </div>

        <div className="flex items-start gap-2">
          <div className="qzp-icon" style={{ width: 32, height: 32, borderRadius: 10 }}>
            <Icon size={15} color={highlight ? "#4B4FDB" : "#475569"} aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-[12px] font-bold text-[#161B33] leading-snug tracking-[-0.01em] [overflow-wrap:anywhere] m-0">
              {title}
            </h3>
            <p className="mt-0.5 font-mono text-[9.5px] leading-[1.38] text-[#64748B] [overflow-wrap:anywhere] m-0">
              {subtitle}
            </p>
          </div>
        </div>
      </div>

      {caption && (
        <div className="mt-2 pt-1.5 border-t border-slate-200/70">
          <span className={`qzp-caption ${highlight ? "highlight" : "neutral"}`}>{caption}</span>
        </div>
      )}
    </div>
  );
}

export default function AutonomousDiscoveryFlowchart() {
  // Ordered sequential node refs matching Orchestration State Machine execution
  const promptRef = useRef(null);
  const planRef = useRef(null);
  const awaitStepRef = useRef(null);
  const credPromptRef = useRef(null);
  const skippedRef = useRef(null);
  const runningRef = useRef(null);
  const mergedRef = useRef(null);
  const signedRef = useRef(null);
  const awaitRouteRef = useRef(null);
  const bubblewrapRef = useRef(null);
  const patchReadyRef = useRef(null);
  const exitExportRef = useRef(null);

  // Ordered edge SVG refs
  const edge01Ref = useRef(null); // PromptReceived -> PlanGenerated
  const edge02Ref = useRef(null); // PlanGenerated -> AwaitingStepApproval
  const edge03Ref = useRef(null); // AwaitingStepApproval -> CredentialPrompt / StepSkipped
  const edge04Ref = useRef(null); // AwaitingStepApproval -> StepRunning
  const edge05Ref = useRef(null); // StepRunning -> ContextMerged
  const edgeLoopRef = useRef(null); // ContextMerged / StepSkipped -> AwaitingStepApproval
  const edgeToSignedRef = useRef(null); // ContextMerged -> ArtifactsSigned
  const edge07Ref = useRef(null); // ArtifactsSigned -> AwaitingRouteApproval
  const edge08Ref = useRef(null); // AwaitingRouteApproval -> BubblewrapSimulate (+ Exit branch)
  const edge09Ref = useRef(null); // BubblewrapSimulate -> PatchReviewReady

  useEffect(() => {
    const HOLD = 420;
    const STEP_GAP = 380;
    const PAUSE = 1400;
    let cancelled = false;
    const timers = [];

    const allNodes = () => [
      promptRef.current,
      planRef.current,
      awaitStepRef.current,
      credPromptRef.current,
      skippedRef.current,
      runningRef.current,
      mergedRef.current,
      signedRef.current,
      awaitRouteRef.current,
      bubblewrapRef.current,
      patchReadyRef.current,
      exitExportRef.current,
    ];

    const allEdges = () => [
      edge01Ref.current,
      edge02Ref.current,
      edge03Ref.current,
      edge04Ref.current,
      edge05Ref.current,
      edgeLoopRef.current,
      edgeToSignedRef.current,
      edge07Ref.current,
      edge08Ref.current,
      edge09Ref.current,
    ];

    function schedule(fn, ms) {
      const id = setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
    }

    function clearAll() {
      allNodes().forEach((el) => el?.classList.remove("lit"));
      allEdges().forEach((el) => el?.classList.remove("lit"));
    }

    // Walk every branch of the Orchestration State Machine sequentially
    const sequence = [
      () => promptRef.current?.classList.add("lit"),
      () => {
        edge01Ref.current?.classList.add("lit");
        planRef.current?.classList.add("lit");
      },
      () => {
        edge02Ref.current?.classList.add("lit");
        awaitStepRef.current?.classList.add("lit");
      },
      () => {
        edge03Ref.current?.classList.add("lit");
        credPromptRef.current?.classList.add("lit");
        skippedRef.current?.classList.add("lit");
      },
      () => {
        edge04Ref.current?.classList.add("lit");
        runningRef.current?.classList.add("lit");
      },
      () => {
        edge05Ref.current?.classList.add("lit");
        mergedRef.current?.classList.add("lit");
      },
      () => {
        edgeLoopRef.current?.classList.add("lit");
      },
      () => {
        edgeToSignedRef.current?.classList.add("lit");
        signedRef.current?.classList.add("lit");
      },
      () => {
        edge07Ref.current?.classList.add("lit");
        awaitRouteRef.current?.classList.add("lit");
      },
      () => {
        edge08Ref.current?.classList.add("lit");
        bubblewrapRef.current?.classList.add("lit");
        exitExportRef.current?.classList.add("lit");
      },
      () => {
        edge09Ref.current?.classList.add("lit");
        patchReadyRef.current?.classList.add("lit");
      },
    ];

    function runStage(idx) {
      if (idx < sequence.length) {
        sequence[idx]();
        schedule(() => runStage(idx + 1), STEP_GAP);
      } else {
        schedule(() => {
          clearAll();
          schedule(() => runStage(0), HOLD);
        }, PAUSE);
      }
    }

    schedule(() => runStage(0), 400);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <Section tight className="bg-white">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
        <div className="qzp-wrap">
          {/* Ambient Animated Blobs (Matching End-to-End Platform Pipeline) */}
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

          <p className="qzp-eyebrow">
            End-to-End Orchestration State Machine · Verify → Route → Prove
          </p>

          <div className="relative z-10 mb-5 flex flex-col lg:flex-row lg:items-end justify-between gap-3">
            <div>
              <h2 className="font-disp text-[25px] sm:text-[32px] font-bold tracking-[-0.02em] text-[#161B33] leading-tight m-0">
                How{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #4f46e5, #0284c7, #0d9488)",
                  }}
                >
                  <QuantZenMark /> Orchestrates
                </span>{" "}
                Every Discovery State
              </h2>
              <p className="mt-2 max-w-[740px] text-[14px] sm:text-[15px] leading-relaxed text-slate-600 m-0">
                Complete execution state machine for natural-language cryptographic discovery: strict
                step-by-step human approval, graceful unconfigured fallback, non-blocking Critical
                alerts, and opt-in <code className="text-[#4338CA] font-mono text-[13px]">bubblewrap</code> simulation.
              </p>
            </div>
            <Link
              to="/product"
              className="inline-flex items-center gap-1.5 self-start lg:self-auto shrink-0 rounded-full border border-indigo-200/80 bg-white px-4 py-2 text-[12.5px] font-semibold text-[#4338CA] no-underline shadow-sm hover:border-[#6D5EF5] transition-colors"
            >
              <span>Inspect Full Platform</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Mobile & Tablet (< 1024px): Simple Static Vertical Text Flow */}
          <ol
            className="relative z-10 lg:hidden list-none p-0 m-0 space-y-3"
            aria-label="QuantZen Orchestration State Machine Steps"
          >
            {MOBILE_STATIC_STATES.map((item) => (
              <li
                key={item.step}
                className="rounded-xl border border-[#E9EAF3] bg-white px-4 py-3 text-left"
              >
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#4338CA] m-0">
                  {item.step}
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600 m-0">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>

          {/* Desktop & Laptop (>= 1024px): Exact Landscape Orchestration State Machine Canvas */}
          <div
            className="hidden lg:block relative z-10 w-full overflow-x-auto pb-2"
            aria-label="QuantZen Orchestration State Machine Landscape Diagram"
          >
            <div className="relative mx-auto w-[1140px] h-[676px]">
              {/* Precision Aligned SVG Transition Layer */}
              <svg
                viewBox="0 0 1140 676"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="qzpGradStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6D5EF5" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                  <marker
                    id="qzpArrow"
                    markerWidth="7"
                    markerHeight="7"
                    refX="6"
                    refY="3.5"
                    orient="auto"
                  >
                    <path d="M0,0.8 L6.2,3.5 L0,6.2 Z" fill="#6D5EF5" />
                  </marker>
                  <marker
                    id="qzpArrowCyan"
                    markerWidth="7"
                    markerHeight="7"
                    refX="6"
                    refY="3.5"
                    orient="auto"
                  >
                    <path d="M0,0.8 L6.2,3.5 L0,6.2 Z" fill="#0EA5E9" />
                  </marker>
                </defs>

                {/* Row 1 Primary Transitions */}
                {/* PromptReceived -> PlanGenerated */}
                <path
                  ref={edge01Ref}
                  d="M 192 117 L 238 117"
                  className="qzp-svg-edge"
                  markerEnd="url(#qzpArrow)"
                />
                {/* PlanGenerated -> AwaitingStepApproval */}
                <path
                  ref={edge02Ref}
                  d="M 426 117 L 468 117"
                  className="qzp-svg-edge"
                  markerEnd="url(#qzpArrow)"
                />
                {/* AwaitingStepApproval -> CredentialPrompt & StepSkipped */}
                <g ref={edge03Ref} className="qzp-svg-edge">
                  <path d="M 548 190 L 548 228 L 392 228 L 392 252" markerEnd="url(#qzpArrow)" />
                  <path d="M 584 190 L 584 252" markerEnd="url(#qzpArrow)" />
                  <path d="M 444 322 L 486 322" markerEnd="url(#qzpArrow)" />
                </g>
                {/* Return Creds Linked -> AwaitingStepApproval */}
                <path
                  d="M 292 254 L 292 210 L 516 210 L 516 192"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  fill="none"
                  markerEnd="url(#qzpArrow)"
                />

                {/* AwaitingStepApproval -> StepRunning */}
                <path
                  ref={edge04Ref}
                  d="M 674 117 L 716 117"
                  className="qzp-svg-edge"
                  markerEnd="url(#qzpArrow)"
                />
                {/* StepRunning -> ContextMerged */}
                <path
                  ref={edge05Ref}
                  d="M 904 117 L 950 117"
                  className="qzp-svg-edge"
                  markerEnd="url(#qzpArrow)"
                />

                {/* Loop Back Arc: ContextMerged (more steps) + StepSkipped (more steps) -> AwaitingStepApproval */}
                <g ref={edgeLoopRef} className="qzp-svg-edge">
                  <path d="M 1043 44 L 1043 16 L 572 16 L 572 42" markerEnd="url(#qzpArrowCyan)" />
                  <path d="M 644 254 L 644 210 L 616 210 L 616 192" markerEnd="url(#qzpArrowCyan)" />
                </g>

                {/* Final Step Complete -> ArtifactsSigned (Row 3 col 1) */}
                <g ref={edgeToSignedRef} className="qzp-svg-edge">
                  <path d="M 1043 190 L 1043 418 L 112 418 L 112 452" markerEnd="url(#qzpArrow)" />
                  <path d="M 692 322 L 840 322 L 840 418" />
                </g>

                {/* Row 3 Route Pipeline Transitions */}
                {/* ArtifactsSigned -> AwaitingRouteApproval */}
                <path
                  ref={edge07Ref}
                  d="M 224 525 L 292 525"
                  className="qzp-svg-edge"
                  markerEnd="url(#qzpArrow)"
                />
                {/* AwaitingRouteApproval -> BubblewrapSimulate & Exit */}
                <g ref={edge08Ref} className="qzp-svg-edge">
                  <path d="M 518 525 L 600 525" markerEnd="url(#qzpArrow)" />
                  <path d="M 406 596 L 406 626" markerEnd="url(#qzpArrow)" />
                </g>
                {/* BubblewrapSimulate -> PatchReviewReady */}
                <path
                  ref={edge09Ref}
                  d="M 824 525 L 902 525"
                  className="qzp-svg-edge"
                  markerEnd="url(#qzpArrow)"
                />
              </svg>

              {/* Loop & Transition Micro-Labels */}
              <div className="pointer-events-none absolute top-[4px] left-[695px] rounded-full bg-white border border-indigo-200 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#4338CA] flex items-center gap-1 shadow-xs">
                <RotateCcw size={10} />
                <span>More steps remaining · Loop Step 1..6</span>
              </div>
              <div className="pointer-events-none absolute top-[98px] left-[198px] font-mono text-[8.5px] font-semibold text-[#64748B]">
                intent
              </div>
              <div className="pointer-events-none absolute top-[98px] left-[434px] font-mono text-[8.5px] font-semibold text-[#64748B]">
                queue
              </div>
              <div className="pointer-events-none absolute top-[98px] left-[673px] font-mono text-[8.5px] font-semibold text-[#4338CA]">
                Approve
              </div>
              <div className="pointer-events-none absolute top-[98px] left-[910px] font-mono text-[8.5px] font-semibold text-[#64748B]">
                merge
              </div>
              <div className="pointer-events-none absolute top-[198px] left-[312px] rounded bg-white/95 px-1.5 font-mono text-[8.5px] font-semibold text-[#4338CA]">
                Creds / Offline Upload
              </div>
              <div className="pointer-events-none absolute top-[216px] left-[424px] rounded bg-white/95 px-1.5 font-mono text-[8.5px] font-semibold text-[#64748B]">
                Unconfigured
              </div>
              <div className="pointer-events-none absolute top-[214px] left-[556px] rounded bg-white/95 px-1 font-mono text-[8.5px] font-semibold text-[#64748B]">
                Skip
              </div>
              <div className="pointer-events-none absolute top-[304px] left-[453px] font-mono text-[8px] font-semibold text-[#64748B]">
                Skip
              </div>
              <div className="pointer-events-none absolute top-[406px] left-[458px] rounded-full bg-white border border-indigo-200 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[#4338CA]">
                Final step complete (ContextMerged / StepSkipped) → Signed Artifacts
              </div>
              <div className="pointer-events-none absolute top-[506px] left-[228px] font-mono text-[8.5px] font-semibold text-[#64748B]">
                4 artifacts
              </div>
              <div className="pointer-events-none absolute top-[506px] left-[523px] font-mono text-[8.5px] font-semibold text-[#4338CA]">
                /code-simulate
              </div>
              <div className="pointer-events-none absolute top-[506px] left-[832px] font-mono text-[8.5px] font-semibold text-[#059669]">
                0 prod edits
              </div>
              <div className="pointer-events-none absolute top-[602px] left-[414px] rounded bg-white/90 px-1 font-mono text-[8.5px] font-semibold text-[#64748B]">
                Export only
              </div>

              {/* ROW 1 STATES (Primary Discovery Flow) */}
              <StateNode
                innerRef={promptRef}
                indexLabel="[*] · 01"
                badge="Start"
                title="PromptReceived"
                subtitle="Parse intent & match targets (code, TLS, cloud, HSM, ELF)."
                caption="Private perimeter"
                highlight
                icon={Terminal}
                style={{ position: "absolute", left: 6, top: 44, width: 186, height: 146 }}
              />

              <StateNode
                innerRef={planRef}
                indexLabel="STATE 02"
                title="PlanGenerated"
                subtitle="Build context-chained plan & queue Step 1..6 in order."
                caption="Read-only verified"
                icon={GitBranch}
                style={{ position: "absolute", left: 240, top: 44, width: 186, height: 146 }}
              />

              <StateNode
                innerRef={awaitStepRef}
                indexLabel="STATE 03"
                badge="Strict Gate"
                title="AwaitingStepApproval"
                subtitle="Approve, Skip, or handle unconfigured target."
                caption="Step checkpoint"
                highlight
                icon={UserCheck}
                style={{ position: "absolute", left: 470, top: 44, width: 204, height: 146 }}
              />

              <StateNode
                innerRef={runningRef}
                indexLabel="STATE 04"
                title="StepRunning"
                subtitle="Run approved read-only scan with upstream context."
                caption="Zero secret reads"
                icon={Play}
                style={{ position: "absolute", left: 718, top: 44, width: 186, height: 146 }}
              />

              <StateNode
                innerRef={mergedRef}
                indexLabel="STATE 05"
                badge="Audit Chain"
                title="ContextMerged"
                subtitle="Stream Critical alerts + append SHA-256 digest."
                caption="Feeds next steps"
                highlight
                icon={Layers}
                style={{ position: "absolute", left: 952, top: 44, width: 182, height: 146 }}
              />

              {/* GRACEFUL FALLBACK & SKIP BRANCHES */}
              <StateNode
                innerRef={credPromptRef}
                indexLabel="BRANCH A"
                title="CredentialPrompt"
                subtitle="Unconfigured: link vault creds or upload offline ELF/config."
                caption="Graceful fallback"
                icon={KeyRound}
                style={{ position: "absolute", left: 240, top: 254, width: 204, height: 136 }}
              />

              <StateNode
                innerRef={skippedRef}
                indexLabel="BRANCH B"
                title="StepSkipped"
                subtitle="Operator skips step or pilot target; hashed to audit chain."
                caption="Logged non-blocking"
                icon={SkipForward}
                style={{ position: "absolute", left: 488, top: 254, width: 204, height: 136 }}
              />

              {/* ROW 3 STATES (Evidence Signing & Opt-In Route Pipeline) */}
              <StateNode
                innerRef={signedRef}
                indexLabel="STATE 06"
                badge="Verify & Prove"
                title="ArtifactsSigned"
                subtitle="Emit CycloneDX 1.6 CBOM, Qiskit Risk Report, Receipt & Plan."
                caption="4 signed artifacts"
                highlight
                icon={FileCheck2}
                style={{ position: "absolute", left: 6, top: 454, width: 218, height: 142 }}
              />

              <StateNode
                innerRef={awaitRouteRef}
                indexLabel="STATE 07"
                badge="Route Gate"
                title="AwaitingRouteApproval"
                subtitle="Human picks sandbox simulation or discovery export only."
                caption="Mandatory approval"
                highlight
                icon={ShieldAlert}
                style={{ position: "absolute", left: 294, top: 454, width: 224, height: 142 }}
              />

              <StateNode
                innerRef={bubblewrapRef}
                indexLabel="STATE 08"
                badge="Route"
                title="BubblewrapSimulate"
                subtitle="Run /code-simulate ML-KEM / ML-DSA diffs via OpenSSL 3.5+."
                caption="--unshare-net sandbox"
                highlight
                icon={Boxes}
                style={{ position: "absolute", left: 602, top: 454, width: 222, height: 142 }}
              />

              <StateNode
                innerRef={patchReadyRef}
                indexLabel="STATE 09 · [*]"
                badge="Complete"
                title="PatchReviewReady"
                subtitle="Verified cryptographic diff ready for human PR review."
                caption="0 prod mutations"
                highlight
                icon={CheckCircle2}
                style={{ position: "absolute", left: 904, top: 454, width: 230, height: 142 }}
              />

              {/* Exit Discovery-Only Node */}
              <div
                ref={exitExportRef}
                style={{ position: "absolute", left: 294, top: 628, width: 224, height: 40 }}
                className="qzp-node !flex-row items-center !justify-center gap-2 px-3 py-2"
              >
                <LogOut size={14} color="#475569" aria-hidden="true" />
                <span className="font-mono text-[10px] font-semibold text-[#161B33] whitespace-nowrap">
                  [*] Export Discovery Artifacts Only
                </span>
              </div>
            </div>
          </div>

          {/* Dependency-Ordered Connector Reference Bar */}
          <div className="relative z-10 mt-4 rounded-2xl border border-[#E9EAF3] bg-white/90 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#6D5EF5]">
              Queued Dependency Order (States 03 → 05):
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {CONNECTOR_QUEUE.map((label, idx) => (
                <span key={label} className="inline-flex items-center gap-1.5">
                  <span className="rounded-full bg-[#F1F2F9] border border-[#E2E4F0] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#161B33]">
                    {label}
                  </span>
                  {idx < CONNECTOR_QUEUE.length - 1 && (
                    <ArrowRight size={11} className="text-[#6D5EF5]" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
