import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import { trackEvent } from "../lib/analytics";

const QUESTIONS = [
  {
    id: "inventory",
    domain: "Verify · Discovery",
    prompt: "How complete is your current inventory of RSA, ECC, and symmetric cryptography across source code, vendor binaries, and cloud KMS/HSMs?",
    options: [
      { label: "No formal cryptographic inventory or CBOM exists yet", score: 0 },
      { label: "Spreadsheet or external SSL/TLS certificate tracker only", score: 4 },
      { label: "Partial code/dependency scanning without binary or runtime telemetry", score: 7 },
      { label: "Automated CycloneDX CBOM covering source, binaries, cloud & live wire", score: 10 },
    ],
  },
  {
    id: "hndl",
    domain: "Risk · HNDL Exposure",
    prompt: "What is the required confidentiality lifespan of your sensitive financial, identity, health, or intellectual-property records?",
    options: [
      { label: "15+ years (or permanent national/financial records)", score: 2 },
      { label: "7-15 years (banking, payment KYC, medical/automotive lifecycles)", score: 4 },
      { label: "3-7 years", score: 7 },
      { label: "Under 3 years / ephemeral public data only", score: 10 },
    ],
  },
  {
    id: "buffers",
    domain: "Route · Buffer Agility",
    prompt: "Have your engineering teams checked C/C++, Java, or Node codebases for fixed-size buffers (e.g., 64B-256B arrays) that could overflow under ML-KEM/ML-DSA keys?",
    options: [
      { label: "Never checked; legacy fixed buffers likely exist", score: 0 },
      { label: "Aware of the risk, no automated AST check run yet", score: 3 },
      { label: "Manual review started on critical payment/auth modules", score: 6 },
      { label: "Automated AST buffer agility scoring & dynamic sizing verified", score: 10 },
    ],
  },
  {
    id: "custody",
    domain: "Verify · Key Custody & PRNG",
    prompt: "How are signing keys stored and generated across applications and microservices?",
    options: [
      { label: "Unknown; hardcoded keys or PEM files on disk likely exist", score: 0 },
      { label: "Mostly env vars / config files; PRNGs not systematically audited", score: 3 },
      { label: "Cloud KMS / HSM for core keys; legacy PRNGs still under review", score: 7 },
      { label: "100% KMS/HSM custody verified & zero weak CWE-338 PRNGs", score: 10 },
    ],
  },
  {
    id: "sandbox",
    domain: "Route · Migration Testing",
    prompt: "Can your teams test hybrid PQC algorithms (such as X25519+ML-KEM-768 or ML-DSA-65) in an isolated regression sandbox before production release?",
    options: [
      { label: "No PQC test environment or OpenSSL 3.5+/PQC capability yet", score: 0 },
      { label: "Ad-hoc developer tests only", score: 4 },
      { label: "Staging TLS tests underway without automated diff validation", score: 7 },
      { label: "Fail-closed sandboxed migration + automated regression suite", score: 10 },
    ],
  },
  {
    id: "governance",
    domain: "Prove · Audit & Mandates",
    prompt: "Can you produce tamper-evident compliance evidence mapped to RBI Q-SAFE, DPDP Rules, NSA CNSA 2.0, EU CRA, or NIST IR 8547?",
    options: [
      { label: "Manual annual audit PDFs only", score: 1 },
      { label: "Point-in-time VAPT reports without cryptographic mapping", score: 4 },
      { label: "Internal tracking mapped to one framework", score: 7 },
      { label: "Continuous verification + hash-chained evidence across frameworks", score: 10 },
    ],
  },
];

export default function ReadinessAssessmentTool() {
  const [answers, setAnswers] = useState({});
  const [completed, setCompleted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const totalMax = QUESTIONS.length * 10;

  const result = useMemo(() => {
    const raw = Object.values(answers).reduce((acc, v) => acc + v, 0);
    const pct = Math.round((raw / totalMax) * 100);
    let tier = "Early / High Exposure";
    let tone = "text-rose-700 bg-rose-50 border-rose-200";
    let nextStep =
      "Prioritize automated CycloneDX CBOM discovery across code and compiled binaries, remediate hardcoded keys / CWE-338 PRNGs, and run fixed-buffer agility checks.";

    if (pct >= 75) {
      tier = "Advanced Crypto-Agile";
      tone = "text-emerald-700 bg-emerald-50 border-emerald-200";
      nextStep =
        "Expand hybrid ML-KEM/ML-DSA sandbox validation to remaining partner APIs and maintain continuous Red Agent & SHA-256 drift evidence.";
    } else if (pct >= 45) {
      tier = "Transitional / Partial Visibility";
      tone = "text-amber-800 bg-amber-50 border-amber-200";
      nextStep =
        "Close build-vs-runtime blind spots (binaries, AWS KMS/ELB, eBPF TLS), eliminate fixed-buffer blockers (/cbom/agility), and stage hybrid PQC in an isolated sandbox.";
    }
    return { raw, pct, tier, tone, nextStep };
  }, [answers, totalMax]);

  const handleComplete = () => {
    setCompleted(true);
    trackEvent("readiness_assessment_complete", { score_pct: result.pct, tier: result.tier });
  };

  const downloadSummary = () => {
    const md = `# QuantZen™ Quantum Readiness Self-Assessment Summary\n\n- **Readiness Score:** ${result.pct}% (${result.raw}/${totalMax})\n- **Readiness Tier:** ${result.tier}\n- **Recommended Priority:** ${result.nextStep}\n\n*Generated locally in your browser via www.quantzenpqc.com/tools/quantum-readiness-assessment — no confidential data transmitted.*\n`;
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "quantzen-quantum-readiness-summary.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <PageMeta
        path="/tools/quantum-readiness-assessment"
        title="Free Quantum Readiness Assessment Questionnaire | QuantZen"
        exactTitle={true}
        description="Assess enterprise cryptographic discovery, HNDL exposure, buffer agility, key custody, and regulatory readiness across India, US, EU, and UK in 3 minutes."
        breadcrumbs={[
          { name: "Tools", path: "/tools" },
          { name: "Quantum Readiness Assessment", path: "/tools/quantum-readiness-assessment" },
        ]}
      />

      <Section className="bg-white">
        <Wrap>
          <div className="mx-auto max-w-[860px]">
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 font-mono text-[11px] text-slate-500">
              <Link to="/" className="hover:text-indigo-600 no-underline">Home</Link>
              <span>/</span>
              <Link to="/tools" className="hover:text-indigo-600 no-underline">Tools</Link>
              <span>/</span>
              <span className="text-indigo-600">Quantum Readiness Assessment</span>
            </nav>

            <h1 className="text-[30px] sm:text-[38px] font-bold text-slate-900 leading-tight">
              Enterprise Quantum Readiness Assessment
            </h1>
            <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">
              Score your organization across the Verify → Route → Prove lifecycle. Processed 100%
              client-side in your browser.
            </p>

            <div className="mt-8 space-y-6">
              {QUESTIONS.map((q, idx) => (
                <fieldset
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-indigo-600">
                      0{idx + 1} · {q.domain}
                    </span>
                  </div>
                  <legend className="text-[16px] font-bold text-slate-900 mb-4">{q.prompt}</legend>
                  <div className="grid grid-cols-1 gap-2.5">
                    {q.options.map((opt) => {
                      const selected = answers[q.id] === opt.score;
                      return (
                        <label
                          key={opt.label}
                          className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-[14px] cursor-pointer transition-colors ${
                            selected
                              ? "border-indigo-500 bg-indigo-50/70 text-slate-900 font-medium"
                              : "border-slate-200 bg-slate-50/50 text-slate-700 hover:border-indigo-200"
                          }`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            checked={selected}
                            onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.score }))}
                            className="accent-indigo-600"
                          />
                          <span>{opt.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/40 p-6">
              <div>
                <p className="font-mono text-[12px] text-slate-600">
                  Progress: {answeredCount} of {QUESTIONS.length} domains answered
                </p>
                <p className="text-[14px] font-semibold text-slate-900 mt-0.5">
                  Calculate your readiness score &amp; next-step priority
                </p>
              </div>
              <button
                type="button"
                disabled={answeredCount < QUESTIONS.length}
                onClick={handleComplete}
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 cursor-pointer border-0"
              >
                {answeredCount < QUESTIONS.length
                  ? `Answer all ${QUESTIONS.length} questions`
                  : "View Readiness Result"}
              </button>
            </div>

            {completed && (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-950 text-white p-7 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-300">
                      Assessment Result
                    </span>
                    <h2 className="mt-1 text-[28px] font-bold text-white">
                      Readiness Score: {result.pct}%
                    </h2>
                  </div>
                  <span className={`rounded-full border px-4 py-1.5 text-[12px] font-bold ${result.tone}`}>
                    {result.tier}
                  </span>
                </div>
                <p className="mt-4 text-[14.5px] leading-relaxed text-slate-300">
                  <strong className="text-white">Recommended Priority:</strong> {result.nextStep}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={downloadSummary}
                    className="rounded-lg bg-white px-4 py-2 text-[13px] font-semibold text-slate-900 hover:bg-slate-100 cursor-pointer border-0"
                  >
                    Download Summary (.md) ↓
                  </button>
                  <Link
                    to="/contact"
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-[13px] font-semibold text-white no-underline hover:bg-indigo-500"
                  >
                    Schedule a QuantZen™ Technical Evaluation →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </Wrap>
      </Section>
    </>
  );
}
