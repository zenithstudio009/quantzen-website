import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import AtomDivider from "../components/AtomDivider";
import CtaBand from "../components/CtaBand";
import { QuantZenMark } from "../components/QuantZenMark";

const valueMissionCards = [
  {
    title: "Vision",
    body: "A digital ecosystem where every embedded device, application, API, transaction, and communication channel is prepared for the next generation of cybersecurity threats.",
  },
  {
    title: "Mission",
    body: "Help enterprises and device OEMs transition toward quantum-safe infrastructure, make digital infrastructure and semiconductor hardware more resilient and future-ready, and build lasting digital trust.",
  },
  {
    title: "Core Positioning",
    body: "An Indian deep-technology cybersecurity and post-quantum cryptography (PQC) innovation lab delivering unified Verify → Route → Prove infrastructure across hardware/firmware, cloud infrastructure, and applications.",
  },
  {
    title: "Private-Perimeter Operations",
    body: "Operates locally within client-controlled environments, including offline, air-gapped banking setups and isolated OEM build pipelines, without requiring rip-and-replace of existing systems.",
  },
];

const credentials = [
  {
    label: "Legal Entity",
    value: "QuantNexus Technology Private Limited",
    detail: "CIN: U63999KA2026PTC222762 · GSTIN: 29AABCQ2904R1ZX",
  },
  {
    label: "ISO 9001:2015 Certified",
    value: "Certificate No. E20260852167",
    detail: "Audittech Certification Pvt. Ltd. (Issued Aug 19, 2026 · Valid to Aug 18, 2029)",
  },
  {
    label: "ISO/IEC 27001:2022 & DPIIT",
    value: "Cert. No. ECI/2608/4684 · DIPP285619",
    detail: "ISO/IEC 27001:2022 ISMS (Euroswiss Certification Inc., valid to Aug 19, 2029) & DPIIT Startup Recognition (issued Sept 29, 2026, valid to June 19, 2036; IT Services)",
  },
  {
    label: "Intellectual Property",
    value: "Indian Patent App. No. 202641078837",
    detail: "Patent Pending · National Quantum Mission (NQM) aligned",
  },
];

const leadership = [
  {
    name: "Ashish Janghel",
    role: "Founder & PQC Security Engineer",
    photo: "/team-ashish.jpg",
    bio: "Inventor of QuantZen™ and Indian Patent Application No. 202641078837. Leads core cryptographic intelligence, CBOM engineering, and banking sector delivery.",
    linkedin: "https://www.linkedin.com/in/ashish-janghel/",
  },
  {
    name: "Adrian Hernandez",
    role: "CTO (Hardware / Semiconductor) & Strategic Advisor",
    photo: "/team-adrian.jpg",
    bio: "Leads embedded OEM, semiconductor lifecycle advisory, and global corporate and PQC technology partner strategy from the United States.",
    linkedin: "https://www.linkedin.com/in/iotexpert/",
  },
  {
    name: "Nitish Naik",
    role: "Chief Marketing Officer",
    photo: "/team-nitish.jpg",
    bio: "Leads banking, fintech, and enterprise go-to-market strategy, core-banking ecosystem relationships, and partner channel growth.",
    linkedin: "https://www.linkedin.com/in/nitish-naik-044b5377/",
  },
];

const disciplines = [
  {
    code: "AI",
    title: "Autonomous AI Security Intelligence",
    body: "24/7 SSRF-safe multi-turn HTTP Red Agent and deterministic security checks uncovering live exposure across APIs and enterprise infrastructure.",
  },
  {
    code: "CB",
    title: "Multi-Language CBOM & Agility Friction",
    body: "6-language Tree-sitter AST, offline binary inspection, AWS 11-service discovery, fixed-buffer overflow analysis, and key custody provenance.",
  },
  {
    code: "PQ",
    title: "Crypto-Agile PQC Migration",
    body: "Fail-closed bubblewrap simulation and OpenSSL 3.5+ verification supporting NIST-standardized ML-KEM, ML-DSA, and SLH-DSA alongside hybrid cryptography.",
  },
  {
    code: "EV",
    title: "Three-Layer Cryptographic Assurance",
    body: "SHA-256 hash-chained audit records, IBM Qiskit CRQC resource modeling, and 19-framework regulatory evidence running privately inside your perimeter.",
  },
];

function LatticeField() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(79,70,229,0.16) 1px, transparent 0)",
        backgroundSize: "28px 28px",
        WebkitMaskImage: "radial-gradient(60% 60% at 50% 20%, black 0%, transparent 75%)",
        maskImage: "radial-gradient(60% 60% at 50% 20%, black 0%, transparent 75%)",
      }}
    />
  );
}

export default function About() {
  return (
    <>
      <PageMeta
        path="/about"
        title="Post-Quantum Cryptography Company | QuantNexus Technology"
        exactTitle={true}
        description="About QuantNexus Technology Private Limited (CIN: U63999KA2026PTC222762), Bengaluru-based deep-tech cybersecurity company developing QuantZen."
        breadcrumbs={[{ name: "About QuantNexus", path: "/about" }]}
        schemaType="Person"
      />

      <Section className="bg-white">
        <Wrap>
          <div className="relative overflow-hidden bg-white px-4 py-12 sm:px-10">
            <LatticeField />

            <div className="relative mx-auto max-w-[780px] text-center">
              <div className="mb-6 flex items-center justify-center gap-4">
                <img
                  src="/quantnexus-logo.png"
                  alt="QuantNexus Technology Private Limited"
                  className="h-14 w-auto object-contain"
                />
                <span className="h-8 w-px bg-slate-200" aria-hidden="true" />
                <img
                  src="/Logo.png"
                  alt="QuantZen™"
                  className="h-12 w-auto object-contain"
                />
              </div>

              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-500">
                About QuantNexus Technology Private Limited
              </span>
              <h1 className="mx-auto mt-4 max-w-[700px] text-[34px] font-semibold leading-[1.2] tracking-tight text-slate-900 max-[860px]:text-[27px]">
                Building{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                    backgroundSize: "200% auto",
                    animation: "shimmer 3s linear infinite",
                  }}
                >
                  indigenous cybersecurity
                </span>{" "}
                infrastructure from Karnataka.
              </h1>
              <p className="mx-auto mt-5 max-w-[680px] text-lg leading-relaxed text-slate-600">
                Headquartered in HSR Layout, Bengaluru, QuantNexus Technology Private Limited
                is the deep-technology innovation lab behind <strong><QuantZenMark /></strong>-our unified
                Post-Quantum Cryptography and Autonomous AI Intelligence cybersecurity platform.
              </p>
            </div>

            <div className="relative mx-auto mt-12 grid max-w-[920px] grid-cols-2 gap-5 max-[860px]:grid-cols-1">
              {valueMissionCards.map((c) => (
                <div
                  key={c.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-200 hover:border-indigo-300"
                >
                  <h2 className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-indigo-600">
                    {c.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Wrap>
      </Section>

      <AtomDivider from="#ffffff" to="#ffffff" />

      <Section className="bg-white">
        <Wrap>
          <div className="mx-auto max-w-[720px] text-center mb-12">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-500">
              Verified Corporate Credentials
            </span>
            <h2 className="mx-auto mt-3.5 text-[32px] font-semibold leading-[1.2] tracking-tight text-slate-900 max-[860px]:text-[26px]">
              Governance, quality, and intellectual property
            </h2>
          </div>

          <div className="mx-auto max-w-[920px] grid grid-cols-2 gap-5 max-[760px]:grid-cols-1">
            {credentials.map((cred) => (
              <div
                key={cred.label}
                className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-slate-50 to-white p-6"
              >
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo-600">
                  {cred.label}
                </span>
                <h3 className="mt-2 text-[18px] font-bold text-slate-900">{cred.value}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">{cred.detail}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </Section>

      <AtomDivider from="#ffffff" to="#ffffff" />

      <Section className="bg-white">
        <Wrap>
          <div className="mx-auto max-w-[720px] text-center mb-12">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-500">
              Leadership
            </span>
            <h2 className="mx-auto mt-3.5 text-[32px] font-semibold leading-[1.2] tracking-tight text-slate-900 max-[860px]:text-[26px]">
              Built by security engineers &amp; hardware strategists
            </h2>
          </div>

          <div className="mx-auto max-w-[980px] grid grid-cols-3 gap-6 max-[860px]:grid-cols-1">
            {leadership.map((person) => (
              <div
                key={person.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-[0_4px_18px_rgba(99,102,241,0.05)]"
              >
                <div>
                  <div className="mb-5 h-56 w-full overflow-hidden rounded-xl border border-slate-100 bg-slate-900">
                    <img
                      src={person.photo}
                      alt={`${person.name}, ${person.role} at QuantNexus`}
                      width="240"
                      height="260"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <h3 className="text-[18px] font-bold text-slate-900">{person.name}</h3>
                  <p className="mt-1 font-mono text-[11.5px] font-semibold text-indigo-600">{person.role}</p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600">{person.bio}</p>
                </div>
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-indigo-600 hover:text-indigo-800 no-underline"
                >
                  LinkedIn Profile →
                </a>
              </div>
            ))}
          </div>
        </Wrap>
      </Section>

      <AtomDivider from="#ffffff" to="#ffffff" />

      <Section className="bg-white">
        <Wrap>
          <div className="bg-transparent px-4 py-10 sm:px-10">
            <div className="mx-auto max-w-[720px] text-center">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-500">
                Engineering Focus
              </span>
              <h2 className="mx-auto mt-4 max-w-[560px] text-[34px] font-semibold leading-[1.2] tracking-tight text-slate-900 max-[860px]:text-[27px]">
                Four disciplines, one{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                    backgroundSize: "200% auto",
                    animation: "shimmer 3s linear infinite",
                  }}
                >
                  unified platform
                </span>
                .
              </h2>
            </div>
            <div className="mx-auto mt-10 max-w-[820px] border-t border-slate-200">
              {disciplines.map((d) => (
                <div
                  key={d.title}
                  className="grid grid-cols-[56px_1fr] gap-6 border-b border-slate-200 py-7 max-[560px]:grid-cols-[40px_1fr] max-[560px]:gap-4"
                >
                  <span className="mt-0.5 flex h-7 w-10 items-center justify-center rounded-md border border-indigo-200 bg-indigo-50 font-mono text-[11px] font-semibold tracking-wide text-indigo-600">
                    {d.code}
                  </span>
                  <div>
                    <h3 className="text-[19px] font-semibold text-slate-900">{d.title}</h3>
                    <p className="mt-2 max-w-[600px] text-[15px] leading-relaxed text-slate-600">{d.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16">
              <CtaBand
                eyebrow="Work With QuantNexus"
                heading="Discuss a QuantZen™ pilot or partnership."
                body="Connect directly with our Bengaluru team for technical briefings, banking evaluations, or OEM architecture reviews."
                ctaLabel="Contact QuantNexus →"
              />
            </div>
          </div>
        </Wrap>
      </Section>
    </>
  );
}
