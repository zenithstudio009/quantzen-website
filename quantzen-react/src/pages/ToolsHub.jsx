import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import CtaBand from "../components/CtaBand";
import { trackEvent } from "../lib/analytics";

const TOOLS = [
  {
    badge: "Assessment · 3 Min",
    title: "Quantum Readiness Assessment Questionnaire",
    desc: "Evaluate cryptographic discovery coverage, HNDL confidentiality shelf-life, fixed-buffer agility, key custody, and regulatory timelines across India, US, EU, and UK.",
    to: "/tools/quantum-readiness-assessment",
    cta: "Start Assessment →",
  },
  {
    badge: "Engineering Calculator",
    title: "PQC Algorithm & Fixed-Buffer Comparator",
    desc: "Compare RSA, ECC, ML-KEM (FIPS 203), ML-DSA (FIPS 204), and SLH-DSA (FIPS 205) key/signature byte sizes, test fixed buffer overflow limits, and calculate 128B/1500B MTU fragmentation.",
    to: "/tools/pqc-algorithm-comparator",
    cta: "Compare Algorithms →",
  },
  {
    badge: "Synthetic Demo & Templates",
    title: "CycloneDX CBOM Explorer & Migration Calculator",
    desc: "Explore a synthetic banking and firmware CycloneDX 1.6 CBOM with /cbom/agility and CWE-338 findings, download a starter CBOM JSON template, and estimate migration effort.",
    to: "/tools/cbom-explorer",
    cta: "Open CBOM Explorer →",
  },
  {
    badge: "Standards Directory",
    title: "NIST PQC & Global Mandate Reference Centre",
    desc: "Filterable directory of NIST FIPS 203/204/205, NIST IR 8547, OWASP CycloneDX, RBI Q-SAFE, India DPDP Rules, NSA CNSA 2.0, EU CRA, and UK NCSC.",
    to: "/tools/nist-pqc-reference",
    cta: "Browse Reference Centre →",
  },
];

const CHECKLIST_MD = `# Enterprise Post-Quantum Cryptography Migration Checklist (QuantZen™)

1. **Governance & Regulatory Scope**
   - [ ] Identify applicable mandates (India RBI Q-SAFE, DPDP Rules May 2027, US NIST IR 8547 / NSA CNSA 2.0, EU CRA Dec 2027, UK NCSC).
   - [ ] Classify data confidentiality lifespans (10-20+ yr HNDL exposure).

2. **Verify: Cryptographic Discovery & CycloneDX CBOM**
   - [ ] Scan source repositories across all active languages (C/C++, Java, Kotlin, Go, Python, JS/TS).
   - [ ] Inspect compiled third-party binaries (.jar, .war, .class, .so, .dll, .exe).
   - [ ] Perform read-only cloud KMS/HSM/ACM/ELB discovery without extracting secret values.
   - [ ] Correlate static CBOM against live negotiated TLS ciphers (e.g., eBPF libssl telemetry).

3. **Verify: Operational Agility & Key Custody**
   - [ ] Flag fixed-size buffers (char[], uint8_t[], ByteBuffer, Buffer.alloc) sized < 4 KB.
   - [ ] Eliminate hardcoded private keys and PEM files on disk; migrate to KMS/HSM custody.
   - [ ] Replace non-CSPRNG randomness (MITRE CWE-338) with verified CSPRNGs.

4. **Route: Sandboxed Hybrid PQC Migration**
   - [ ] Test hybrid X25519+ML-KEM-768 and ML-DSA-65 upgrades inside isolated sandboxes.
   - [ ] Run OpenSSL 3.5+ roundtrip interoperability and full regression suites before PR review.

5. **Prove: Continuous Verification & Audit Chain**
   - [ ] Enable recurring endpoint/API verification to catch cipher drift.
   - [ ] Archive tamper-evident SHA-256 verification receipts mapped to compliance frameworks.
`;

export default function ToolsHub() {
  const downloadChecklist = () => {
    const blob = new Blob([CHECKLIST_MD], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "quantzen-enterprise-pqc-migration-checklist.md";
    a.click();
    URL.revokeObjectURL(url);
    trackEvent("checklist_download", { asset: "pqc_migration_checklist" });
  };

  return (
    <>
      <PageMeta
        path="/tools"
        title="Free Post-Quantum Cryptography & CBOM Tools | QuantZen"
        exactTitle={true}
        description="Client-side PQC engineering tools: Quantum Readiness Assessment, ML-KEM/ML-DSA/SLH-DSA Algorithm & Buffer Comparator, Sample CBOM Explorer, and NIST Reference Centre."
        breadcrumbs={[{ name: "Tools", path: "/tools" }]}
      />

      <Section className="bg-[#07071a] text-white">
        <Wrap>
          <div className="mx-auto max-w-[920px]">
            <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo-200">
              Client-Side PQC Engineering Utilities
            </span>
            <h1 className="mt-4 text-[32px] sm:text-[42px] font-bold leading-tight text-white">
              Interactive Post-Quantum Readiness &amp; CBOM Tools
            </h1>
            <p className="mt-4 max-w-[740px] text-[16.5px] leading-relaxed text-slate-300">
              All calculators, questionnaires, and CBOM explorers below execute 100% locally in your
              browser. Never upload confidential proprietary source code or private keys to public
              web forms. For full repository and air-gapped evaluation, request an on-premises QuantZen™ pilot.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={downloadChecklist}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-4 sm:px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 cursor-pointer border-0 text-center"
              >
                <span>Download PQC Migration Checklist</span>
                <span className="whitespace-nowrap">(.md) ↓</span>
              </button>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-600 px-4 sm:px-5 py-2.5 text-sm font-semibold text-slate-200 no-underline hover:border-sky-400 hover:text-white"
              >
                Request Air-Gapped Evaluation →
              </Link>
            </div>
          </div>
        </Wrap>
      </Section>

      <Section className="bg-white">
        <Wrap>
          <div className="mx-auto max-w-[980px]">
            <div className="grid grid-cols-2 gap-6 max-[820px]:grid-cols-1 mb-14">
              {TOOLS.map((tool) => (
                <div
                  key={tool.to}
                  className="rounded-2xl border border-slate-200 bg-white p-7 flex flex-col justify-between shadow-[0_6px_24px_rgba(99,102,241,0.06)] hover:border-indigo-300 transition-colors"
                >
                  <div>
                    <span className="inline-block rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-indigo-700">
                      {tool.badge}
                    </span>
                    <h2 className="mt-4 text-[21px] font-bold text-slate-900">{tool.title}</h2>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-600">{tool.desc}</p>
                  </div>
                  <Link
                    to={tool.to}
                    className="mt-6 inline-flex w-fit items-center rounded-lg bg-slate-900 px-4 py-2.5 text-[13.5px] font-semibold text-white no-underline hover:bg-indigo-600 transition-colors"
                  >
                    {tool.cta}
                  </Link>
                </div>
              ))}
            </div>

            <CtaBand
              eyebrow="Private Perimeter Deployment"
              heading="Need automated 6-language AST, binary, and AWS CBOM discovery?"
              body="Deploy QuantZen™ inside your own VPC, CI/CD pipeline, or air-gapped network without exposing source code or secrets."
              ctaLabel="Schedule a Live Demo →"
            />
          </div>
        </Wrap>
      </Section>
    </>
  );
}
