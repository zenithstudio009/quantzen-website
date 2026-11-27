import { useEffect, useRef, useState } from "react";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";

const INDIGO = "rgba(99,102,241,0.42)";
const SKY = "rgba(186,230,253,0.9)";
const INDIGO_SOLID = "rgba(99,102,241,1)";
const SKY_SOLID = "rgba(56,131,217,1)";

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

function GradientHeading({ children, highlight }) {
  return (
    <h1 className="max-w-[760px] text-[34px] max-[860px]:text-[27px] font-bold text-gray-950 leading-snug">
      {children}{" "}
      <span
        className="bg-clip-text text-transparent"
        style={{
          backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
          backgroundSize: "200% auto",
          animation: "shimmer 3s linear infinite",
        }}
      >
        {highlight}
      </span>
    </h1>
  );
}

function Dot() {
  return (
    <span
      className="mt-[9px] shrink-0 w-[6px] h-[6px] rounded-full"
      style={{ background: "linear-gradient(135deg, #6366F1 0%, #38BFE3 100%)" }}
    />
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
      { threshold: 0.08, rootMargin: "0px 0px -80px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

const sections = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    body: [
      { type: "p", text: "Welcome to QuantZen™, a platform developed by QuantNexus Technology Private Limited (CIN: U63999KA2026PTC222762), incorporated in Karnataka, India." },
      { type: "p", text: "QuantNexus Technology Private Limited is committed to protecting your privacy and handling your personal information responsibly in accordance with applicable Indian law, including the Digital Personal Data Protection (DPDP) Act and Rules. This Privacy Policy explains how we collect, use, disclose, and protect information when you visit www.quantzenpqc.com or communicate with us." },
      { type: "p", text: "By accessing our website, you agree to the practices described in this Privacy Policy." },
    ],
  },
  {
    id: "company-information",
    number: "02",
    title: "Company Information",
    body: [
      {
        type: "info",
        rows: [
          ["Company", "QuantNexus Technology Private Limited"],
          ["CIN", "U63999KA2026PTC222762"],
          ["GSTIN", "29AABCQ2904R1ZX"],
          ["Headquarters", "HSR Layout, Bengaluru, Karnataka, India"],
          ["Email", "ashish.janghel@quantzenpqc.com"],
          ["Phone", "+91 8147875359"],
          ["Website", "www.quantzenpqc.com"],
        ],
      },
    ],
  },
  {
    id: "information-we-collect",
    number: "03",
    title: "Information We Collect",
    body: [
      { type: "sub", text: "Personal & Business Contact Information" },
      {
        type: "list",
        items: ["Organization name", "Work email address", "Name and job title (when provided)", "Phone number", "Inquiry context submitted through contact forms or newsletter signups"],
      },
      { type: "sub", text: "Technical Information" },
      { type: "p", text: "When you visit our website we may automatically collect standard operational telemetry:" },
      {
        type: "list",
        items: ["IP address", "Browser type and version", "Device and operating system metadata", "Pages visited and referring URL", "Essential session and security logs"],
      },
    ],
  },
  {
    id: "how-we-use-information",
    number: "04",
    title: "How We Use Your Information",
    body: [
      { type: "p", text: "We use collected information strictly to:" },
      {
        type: "list",
        items: [
          "Respond to enterprise demos, pilot scoping, and partnership inquiries",
          "Deliver requested QuantNexus Intelligence Brief updates",
          "Provide technical architecture information and security documentation",
          "Improve website reliability, performance, and security",
          "Protect our web infrastructure from abuse",
          "Comply with applicable legal and regulatory obligations",
        ],
      },
    ],
  },
  {
    id: "cookies",
    number: "05",
    title: "Cookies",
    body: [
      { type: "p", text: "Our website may use essential and optional analytics cookies to:" },
      {
        type: "list",
        items: ["Maintain website security and session continuity", "Remember user preferences", "Measure website performance"],
      },
      { type: "p", text: "You may manage or disable cookies through your browser settings. See our Cookie Policy for details." },
    ],
  },
  {
    id: "enterprise-communications",
    number: "06",
    title: "Enterprise Communications & Product Isolation",
    body: [
      { type: "p", text: "If you request product demonstrations, pilot evaluations, workshops, or documentation, we retain your business contact details solely to coordinate those engagements." },
      { type: "p", text: "Customer source code, firmware binaries, and CBOM inventories analyzed by QuantZen™ run inside client-controlled or air-gapped environments and are never transmitted to public marketing servers." },
    ],
  },
  {
    id: "information-sharing",
    number: "07",
    title: "Information Sharing",
    body: [
      { type: "p", text: "We do not sell personal information. Information may only be shared under the following circumstances:" },
      {
        type: "list",
        items: [
          "With vetted hosting and database infrastructure providers supporting our website operations",
          "Where required by applicable law, regulation, or court order",
          "To protect our legal rights and prevent security incidents",
        ],
      },
    ],
  },
  {
    id: "data-security",
    number: "08",
    title: "Data Security",
    body: [
      { type: "p", text: "QuantNexus Technology Private Limited implements administrative, technical, and organizational safeguards certified under ISO 9001:2015 (Certificate No. E20260852167) quality management and ISO/IEC 27001:2022 (Certificate No. ECI/2608/4684) information security management standards." },
      { type: "p", text: "No internet transmission can be guaranteed to be completely secure; avoid sending sensitive or confidential material before executing an NDA." },
    ],
  },
  {
    id: "international-transfers",
    number: "09",
    title: "Jurisdiction & Processing",
    body: [
      { type: "p", text: "Website inquiry data is processed in accordance with applicable Indian data protection law and only with infrastructure providers maintaining appropriate contractual and security safeguards." },
    ],
  },
  {
    id: "data-retention",
    number: "10",
    title: "Data Retention",
    body: [
      { type: "p", text: "We retain business inquiry and subscription information only for as long as necessary to:" },
      {
        type: "list",
        items: ["Provide requested demonstrations or briefings", "Meet legal and compliance obligations", "Enforce agreements or resolve disputes"],
      },
    ],
  },
  {
    id: "your-rights",
    number: "11",
    title: "Your Rights",
    body: [
      { type: "p", text: "Depending on applicable law, you may request to:" },
      {
        type: "list",
        items: ["Access personal information we hold about you", "Correct inaccurate information", "Request erasure or withdrawal of consent", "Restrict specific processing activities"],
      },
      { type: "p", text: "Requests may be sent to ashish.janghel@quantzenpqc.com." },
    ],
  },
  {
    id: "third-party-services",
    number: "12",
    title: "Third-Party Links",
    body: [
      { type: "p", text: "Our website may link to third-party sites (such as LinkedIn or X). We are not responsible for the privacy practices of external platforms." },
    ],
  },
  {
    id: "childrens-privacy",
    number: "13",
    title: "Children's Privacy",
    body: [
      { type: "p", text: "QuantZen™ and QuantNexus services are intended strictly for enterprise and professional audiences and do not knowingly collect information from individuals under 18 years of age." },
    ],
  },
  {
    id: "changes-to-policy",
    number: "14",
    title: "Changes to This Policy",
    body: [
      { type: "p", text: "We may update this Privacy Policy periodically to reflect legal or operational updates. The current version is always published on this page." },
    ],
  },
  {
    id: "contact",
    number: "15",
    title: "Contact",
    body: [
      {
        type: "info",
        rows: [
          ["Company", "QuantNexus Technology Private Limited"],
          ["CIN", "U63999KA2026PTC222762"],
          ["Address", "HSR Layout, Bengaluru, Karnataka, India"],
          ["Email", "ashish.janghel@quantzenpqc.com"],
          ["Phone", "+91 8147875359"],
        ],
      },
    ],
  },
];

function SectionBlock({ text }) {
  switch (text.type) {
    case "p":
      return <p className="text-[14px] leading-[1.75] text-gray-600">{text.text}</p>;
    case "sub":
      return <h4 className="text-[13px] font-bold uppercase tracking-[0.08em] text-indigo-600 mt-1">{text.text}</h4>;
    case "list":
      return (
        <ul className="flex flex-col gap-2.5">
          {text.items.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <Dot />
              <span className="text-[14px] leading-[1.65] text-gray-600">{item}</span>
            </li>
          ))}
        </ul>
      );
    case "info":
      return (
        <div className="rounded-2xl overflow-hidden border" style={{ borderColor: "rgba(99,102,241,0.14)" }}>
          {text.rows.map(([label, value], i) => (
            <div
              key={label}
              className="flex flex-wrap gap-1 sm:gap-6 px-5 py-3.5 text-[13.5px]"
              style={{
                background: i % 2 === 0 ? "rgba(99,102,241,0.035)" : "#ffffff",
                borderTop: i === 0 ? "none" : "1px solid rgba(99,102,241,0.08)",
              }}
            >
              <span className="w-full sm:w-[170px] shrink-0 font-semibold text-gray-800">{label}</span>
              <span className="text-gray-600 break-words">{value}</span>
            </div>
          ))}
        </div>
      );
    default:
      return null;
  }
}

function PolicySection({ section, innerRef, visible }) {
  return (
    <div
      id={section.id}
      ref={innerRef}
      className="scroll-mt-28 rounded-[24px] bg-white p-7 max-[640px]:p-5 flex flex-col gap-4"
      style={{
        border: "1px solid rgba(99,102,241,0.12)",
        boxShadow: "0 1px 2px rgba(15,23,42,0.04), 0 14px 34px rgba(99,102,241,0.07)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(18px)",
        transition: "opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <div className="flex items-center gap-3.5">
        <span
          className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-[12.5px] font-bold text-white"
          style={{ background: "linear-gradient(135deg, #6366F1 0%, #38BFE3 100%)", boxShadow: "0 4px 14px rgba(99,102,241,0.28)" }}
        >
          {section.number}
        </span>
        <h2 className="text-[18px] font-bold text-gray-950 leading-snug">{section.title}</h2>
      </div>
      <div className="flex flex-col gap-3.5 pl-[3px]">
        {section.body.map((block, i) => (
          <SectionBlock key={i} text={block} />
        ))}
      </div>
    </div>
  );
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
        { threshold: 0.06, rootMargin: "0px 0px -60px 0px" }
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach((io) => io && io.disconnect());
  }, [count]);
  return [refs, visible];
}

export default function PrivacyPolicy() {
  const [introRef, introVisible] = useReveal();
  const [sectionRefs, sectionsVisible] = useRevealList(sections.length);
  const [activeId, setActiveId] = useState(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [sectionRefs]);

  return (
    <>
      <PageMeta
        path="/privacypolicy"
        title="Privacy Policy | QuantZen™ by QuantNexus"
        exactTitle={true}
        description="Privacy Policy of QuantNexus Technology Private Limited (CIN: U63999KA2026PTC222762) for www.quantzenpqc.com."
        breadcrumbs={[{ name: "Privacy Policy", path: "/privacypolicy" }]}
      />

      <Section className="!bg-white relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-[160px] left-1/2 -translate-x-1/2 w-[680px] h-[400px] rounded-full blur-[100px]"
          style={{ background: `radial-gradient(circle, ${SKY} 0%, ${INDIGO} 55%, transparent 75%)` }}
        />
        <Wrap className="relative">
          <div
            ref={introRef}
            className="flex flex-col items-center text-center mx-auto"
            style={{
              opacity: introVisible ? 1 : 0,
              transform: introVisible ? "translateY(0)" : "translateY(14px)",
              transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
            }}
          >
            <SectionLabel>Legal</SectionLabel>
            <GradientHeading highlight="Privacy Policy">How we handle your</GradientHeading>
            <p className="mt-4.5 max-w-[680px] text-lg text-slate-600 leading-relaxed">
              QuantZen™ is built by QuantNexus Technology Private Limited (CIN: U63999KA2026PTC222762)
              to respect privacy and keep sensitive cryptographic workflows inside your perimeter.
              This page explains what website data we collect, why we collect it, and your rights.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full px-4 py-[7px] text-[12.5px] font-mono text-slate-500" style={{ background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.14)" }}>
              Effective Date: November 2026
            </span>
          </div>
        </Wrap>
      </Section>

      <Section tight className="!bg-white relative">
        <Wrap>
          <div className="flex gap-10 max-[960px]:flex-col">
            <aside className="w-[240px] shrink-0 max-[960px]:w-full">
              <div className="sticky top-24 max-[960px]:static">
                <div
                  className="rounded-[20px] p-5 max-[960px]:p-4"
                  style={{
                    border: "1px solid rgba(99,102,241,0.14)",
                    background: "linear-gradient(165deg, rgba(186,230,253,0.14) 0%, #ffffff 45%)",
                  }}
                >
                  <h5 className="mb-3 font-mono text-[11px] tracking-[0.12em] text-slate-400 uppercase">On this page</h5>
                  <nav className="flex flex-col max-[960px]:flex-row max-[960px]:flex-wrap gap-1 max-[960px]:gap-2 max-h-[420px] max-[960px]:max-h-none overflow-y-auto pr-1">
                    {sections.map((s) => {
                      const active = activeId === s.id;
                      return (
                        <a
                          key={s.id}
                          href={`#${s.id}`}
                          className="rounded-lg px-3 py-[7px] text-[13px] leading-snug transition-colors max-[960px]:px-2.5 max-[960px]:py-1.5"
                          style={{
                            color: active ? INDIGO_SOLID : "#475569",
                            background: active ? "rgba(99,102,241,0.08)" : "transparent",
                            fontWeight: active ? 600 : 500,
                          }}
                        >
                          <span className="text-slate-400 font-mono text-[11px] mr-1.5">{s.number}</span>
                          {s.title}
                        </a>
                      );
                    })}
                  </nav>
                </div>
              </div>
            </aside>

            <div className="flex-1 min-w-0 flex flex-col gap-6">
              {sections.map((section, i) => (
                <PolicySection
                  key={section.id}
                  section={section}
                  innerRef={(el) => (sectionRefs.current[i] = el)}
                  visible={sectionsVisible[i]}
                />
              ))}

              <div
                className="rounded-[24px] p-7 max-[640px]:p-5 flex flex-col sm:flex-row sm:items-center gap-4 justify-between"
                style={{
                  background: `linear-gradient(135deg, ${INDIGO_SOLID} 0%, ${SKY_SOLID} 100%)`,
                }}
              >
                <div>
                  <h3 className="text-white text-[16px] font-bold mb-1">Have a question about this policy?</h3>
                  <p className="text-white/85 text-[13.5px]">Reach our Bengaluru team for clarification on how website data is handled.</p>
                </div>
                <a
                  href="mailto:ashish.janghel@quantzenpqc.com"
                  className="inline-flex items-center justify-center shrink-0 rounded-[10px] px-5 py-[10px] bg-white text-[13.5px] font-semibold text-indigo-600 no-underline whitespace-nowrap"
                >
                  ashish.janghel@quantzenpqc.com
                </a>
              </div>
            </div>
          </div>
        </Wrap>
      </Section>
    </>
  );
}
