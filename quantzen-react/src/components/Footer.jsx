import { Link } from "react-router-dom";
import Wrap from "./Wrap";
import QuantumReadinessSection from "./QuantumReadinessSection";
import AtomDivider from "./AtomDivider";
import { QuantZenMark } from "./QuantZenMark";

function XIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.26 10.99H16.17l-5.214-6.817L4.99 21.5H1.68l7.73-8.835L1.5 2.25h6.51l4.713 6.231ZM17.083 19.77h1.833L7.084 4.126H5.117Z" />
    </svg>
  );
}

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.3V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.3 2.37 4.3 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM3.55 20.45h3.57V9H3.55v11.45Z" />
    </svg>
  );
}

const footerLinkClass =
  "block cursor-pointer py-1 text-sm text-slate-600 hover:text-indigo-600 transition-colors";

const footerHeadingClass =
  "mb-3 font-mono text-[11px] tracking-[0.12em] text-slate-400 uppercase";

const ctaButtonClass =
  "inline-flex items-center px-[18px] py-[9px] rounded-[9px] bg-gradient-to-br from-sky-500 to-indigo-500 !text-white text-[13.5px] font-semibold no-underline whitespace-nowrap border-none cursor-pointer shadow-[0_4px_18px_rgba(99,102,241,0.30),inset_0_1px_0_rgba(255,255,255,0.14)] transition-[transform,box-shadow] duration-[180ms] ease-out hover:shadow-[0_6px_22px_rgba(99,102,241,0.38),inset_0_1px_0_rgba(255,255,255,0.14)]";

const platformLinks = [
  { label: "Home", to: "/" },
  { label: "Why Now", to: "/whynow" },
  { label: "Platform Overview", to: "/product" },
  { label: "CBOM Scanner", to: "/platform/cbom-cryptographic-discovery" },
  { label: "Crypto-Agility", to: "/platform/crypto-agility" },
  { label: "PQC Migration", to: "/platform/pqc-migration" },
  { label: "Agentic AI Security", to: "/platform/agentic-ai-security" },
];

const solutionLinks = [
  { label: "Banking & Fintech", to: "/solutions/banking-fintech" },
  { label: "Embedded, IoT & Telecom", to: "/solutions/embedded-iot-telecom" },
  { label: "Security Architecture", to: "/security" },
  { label: "Deployment", to: "/deployment" },
  { label: "Use Cases", to: "/use-cases" },
];

const knowledgeLinks = [
  { label: "Whitepaper: The Quantum Era", to: "/resources/whitepapers/understanding-post-quantum-cryptography" },
  { label: "PQC Knowledge Hub", to: "/knowledge" },
  { label: "Free PQC & CBOM Tools", to: "/tools" },
  { label: "Readiness Assessment", to: "/tools/quantum-readiness-assessment" },
  { label: "India RBI & DPDP", to: "/regulations/india-rbi-dpdp" },
  { label: "US NIST & CNSA 2.0", to: "/regulations/us-nist-cnsa" },
  { label: "EU CRA & UK NCSC", to: "/regulations/eu-uk-cra-ncsc" },
];

const companyLinks = [
  { label: "Press & Credentials", to: "/press" },
  { label: "About QuantNexus", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", to: "/privacypolicy" },
  { label: "Terms of Use", to: "/termsofuse" },
  { label: "Cookie Policy", to: "/cookie" },
  { label: "Responsible Disclosure", to: "/responsibledisclosurepolicy" },
  { label: "Export Control Notice", to: "/exportcontrol" },
];

export default function Footer() {
  return (
    <footer className="bg-white pb-10">
      <QuantumReadinessSection />

      <AtomDivider from="#ffffff" to="#ffffff" />

      <Wrap>
        <div className="flex flex-wrap items-start justify-between gap-8 pt-[54px]">
          <div className="max-w-[380px]">
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/" className="flex items-center gap-[10px] font-disp text-[19px] font-semibold tracking-[-0.01em] text-slate-900 no-underline">
                <img src="/Logo.png" alt="QuantZen logo" width="30" height="31" loading="lazy" decoding="async" className="h-[30px] w-auto object-contain" />
                <QuantZenMark tmClassName="text-indigo-600" />
              </Link>
              <span className="h-5 w-px bg-slate-200" aria-hidden="true" />
              <img
                src="/quantnexus-logo.png"
                alt="QuantNexus Technology Private Limited logo"
                width="60"
                height="32"
                loading="lazy"
                decoding="async"
                className="h-[32px] w-auto object-contain"
              />
            </div>

            <p className="mt-3.5 text-[13px] leading-relaxed text-slate-600">
              Autonomous Agentic AI and Post-Quantum Cryptography (PQC) platform designed to help banks, fintechs, telecom operators, semiconductor manufacturers, and critical infrastructure providers discover cryptographic vulnerabilities, automate security assessments, and transition towards quantum-safe security without replacing their existing infrastructure.
            </p>
            <p className="mt-2.5 font-mono text-[12px] text-slate-500">
              Indian Patent Application No.: 202641078837 | Patent Pending
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="https://x.com/quant_zen"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="QuantZen on X"
                className="grid h-8 w-8 place-items-center rounded-full border-[1.5px] border-slate-200 text-slate-500 transition-colors hover:border-indigo-500 hover:text-indigo-600"
              >
                <XIcon />
              </a>
              <a
                href="https://www.linkedin.com/company/quantzen009/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="QuantZen on LinkedIn"
                className="grid h-8 w-8 place-items-center rounded-full border-[1.5px] border-slate-200 text-slate-500 transition-colors hover:border-indigo-500 hover:text-indigo-600"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-[36px]">
            <div>
              <h5 className={footerHeadingClass}>Platform</h5>
              {platformLinks.map((link) => (
                <Link key={link.label} className={footerLinkClass} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>

            <div>
              <h5 className={footerHeadingClass}>Solutions</h5>
              {solutionLinks.map((link) => (
                <Link key={link.label} className={footerLinkClass} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>

            <div>
              <h5 className={footerHeadingClass}>Knowledge &amp; Tools</h5>
              {knowledgeLinks.map((link) => (
                <Link key={link.label} className={footerLinkClass} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>

            <div>
              <h5 className={footerHeadingClass}>Company &amp; Legal</h5>
              {companyLinks.map((link) => (
                <Link key={link.label} className={footerLinkClass} to={link.to}>
                  {link.label}
                </Link>
              ))}
              {legalLinks.map((link) => (
                <Link key={link.label} className={footerLinkClass} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>

            <div>
              <h5 className={footerHeadingClass}>Engage</h5>
              <div className="flex flex-col gap-2.5">
                <Link className={ctaButtonClass} to="/contact">
                  Request a Demo
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-5.5 font-mono text-[12.5px] leading-relaxed text-slate-500">
          <p>
            QuantNexus Technology Private Limited (CIN : U63999KA2026PTC222762) is a Bengaluru-based deep-tech cybersecurity company developing <QuantZenMark />, a Post-Quantum Cryptography and Autonomous AI Intelligence cybersecurity platform. The company focuses on banking, fintech, telecom, semiconductor, IoT, and critical infrastructure sectors, addressing both present-day cyber threats and emerging quantum-computing risks. With proprietary technology developed in-house, ISO 9001:2015 (E20260852167) and ISO/IEC 27001:2022 (ECI/2608/4684) certifications, DPIIT Startup Recognition (DIPP285619), and a pending Indian patent application (202641078837), QuantNexus builds globally scalable, indigenous cybersecurity infrastructure from Karnataka.
          </p>
        </div>
      </Wrap>
    </footer>
  );
}
