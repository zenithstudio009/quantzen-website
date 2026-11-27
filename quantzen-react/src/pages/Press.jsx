import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import CtaBand from "../components/CtaBand";
import { QuantZenMark } from "../components/QuantZenMark";

const verifiedFactSheet = [
  ["Company", "QuantNexus Technology Private Limited"],
  ["CIN", "U63999KA2026PTC222762"],
  ["GSTIN", "29AABCQ2904R1ZX"],
  ["Canonical Product", "QuantZen™"],
  ["Patent Filing", "Indian Patent Application No. 202641078837 (Patent Pending)"],
  ["Quality Certification", "ISO 9001:2015 (Certificate No. E20260852167, Audittech Certification Pvt. Ltd., valid through Aug 18, 2029)"],
  ["Information Security", "ISO/IEC 27001:2022 (Certificate No. ECI/2608/4684, Euroswiss Certification Inc., valid through Aug 19, 2029)"],
  ["Startup & Mission Alignment", "DPIIT Startup Recognition (Cert. No. DIPP285619, issued Sept 29, 2026, valid through June 19, 2036) · National Quantum Mission (NQM) aligned"],
  ["Headquarters", "HSR Layout, Bengaluru, Karnataka, India"],
  ["Press & Inquiries", "ashish.janghel@quantzenpqc.com · +91 8147875359"],
];

export default function Press() {
  return (
    <>
      <PageMeta
        path="/press"
        title="Press Brief & Corporate Credentials | QuantNexus"
        exactTitle={true}
        description="Official QuantNexus Technology Private Limited press brief, corporate credentials, ISO 9001:2015 certification (E20260852167), DPIIT DIPP285619, and QuantZen patent notice."
        breadcrumbs={[{ name: "Press & Credentials", path: "/press" }]}
      />

      <Section className="bg-white">
        <Wrap>
          <div className="mx-auto max-w-[840px] bg-white px-4 py-8 sm:px-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5">
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-indigo-500">
                Official Press Brief &amp; Corporate Credentials
              </span>
              <span className="rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 font-mono text-[10.5px] font-semibold text-indigo-700">
                PATENT PENDING · 202641078837
              </span>
            </div>

            <h1 className="mt-8 max-w-[780px] text-[30px] font-semibold leading-[1.2] tracking-tight text-slate-900 sm:text-[38px]">
              QuantNexus Advances <QuantZenMark />: The Post-Quantum Cryptography and Autonomous AI Intelligence Cybersecurity Platform
            </h1>
            <p className="mt-4 max-w-[700px] text-[17px] leading-relaxed text-slate-600">
              Headquartered in Bengaluru, India, QuantNexus Technology Private Limited pairs
              ISO 9001:2015 certified engineering processes with a unified Verify → Route → Prove
              platform built for banking, fintech, embedded OEM, and critical infrastructure environments.
            </p>

            <div className="mt-10 space-y-5 text-[15.5px] leading-[1.75] text-slate-700">
              <p>
                QuantNexus Technology Private Limited (<span className="font-mono text-[14px]">CIN: U63999KA2026PTC222762</span>)
                is building indigenous cybersecurity infrastructure from Karnataka. Its
                flagship platform, <strong><QuantZenMark /></strong>, addresses both immediate application
                and key-custody vulnerabilities and the multi-year transition to NIST-standardized
                Post-Quantum Cryptography (ML-KEM, ML-DSA, and SLH-DSA).
              </p>
              <p>
                Rather than restricting security to surface-level certificate checks, <QuantZenMark />
                {" "}executes inside client-controlled and air-gapped perimeters: generating CycloneDX
                Cryptographic Bills of Materials (CBOM) across 6 programming languages, compiled
                binaries, 11 AWS cloud services, and live Linux eBPF wire traffic.
              </p>

              <div className="my-8 rounded-r-lg border-l-[3px] border-indigo-500 bg-sky-50/70 py-5 pl-6 pr-5">
                <p className="text-[18px] font-medium italic leading-snug text-slate-800">
                  &ldquo;Regulatory deadlines such as RBI Q-SAFE, DPDP Rules, NSA CNSA 2.0, and the
                  EU Cyber Resilience Act demand proof, not guesswork. <QuantZenMark /> gives institutions
                  full visibility into cryptographic debt and a sandboxed, non-disruptive path to
                  quantum-safe assurance.&rdquo;
                </p>
              </div>

              <p>
                <QuantZenMark /> includes fixed-buffer crypto-agility analysis (<span className="font-mono text-[14px]">/cbom/agility</span>),
                secret custody provenance (<span className="font-mono text-[14px]">/cbom/provenance</span>),
                fail-closed <span className="font-mono text-[14px]">bubblewrap</span> migration sandboxes,
                IBM Qiskit resource estimation, a 24/7 SSRF-safe Autonomous Red Agent, and SHA-256
                hash-chained audit trails across 19 regulatory frameworks.
              </p>
              <p>
                In August 2026, QuantNexus received ISO 9001:2015 certification (Certificate No.{" "}
                <span className="font-mono text-[14px]">E20260852167</span>) and ISO/IEC 27001:2022
                certification (Certificate No. <span className="font-mono text-[14px]">ECI/2608/4684</span>),
                reinforcing quality and information-security governance alongside DPIIT Startup Recognition (
                <span className="font-mono text-[14px]">DIPP285619</span>), and Indian
                Patent Application No. <span className="font-mono text-[14px]">202641078837</span>.
              </p>
            </div>

            <div className="mt-12">
              <h2 className="mb-4 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-indigo-600">
                Verified Corporate Fact Sheet
              </h2>
              <div className="rounded-2xl overflow-hidden border border-indigo-100">
                {verifiedFactSheet.map(([label, value], i) => (
                  <div
                    key={label}
                    className="flex flex-wrap gap-1 sm:gap-6 px-5 py-3.5 text-[13.5px]"
                    style={{
                      background: i % 2 === 0 ? "rgba(99,102,241,0.035)" : "#ffffff",
                      borderTop: i === 0 ? "none" : "1px solid rgba(99,102,241,0.08)",
                    }}
                  >
                    <span className="w-full sm:w-[190px] shrink-0 font-semibold text-slate-900">
                      {label}
                    </span>
                    <span className="text-slate-600 break-words flex-1">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-14">
              <CtaBand
                eyebrow="Media & Institutional Inquiries"
                heading="Request official credentials or a technical briefing."
                body="Reach our Bengaluru team directly for press kits, technical documentation, or pilot evaluations."
                ctaLabel="Contact QuantNexus →"
              />
            </div>
          </div>
        </Wrap>
      </Section>
    </>
  );
}
