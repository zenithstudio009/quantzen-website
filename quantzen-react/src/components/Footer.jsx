import { Link } from "react-router-dom";
import Wrap from "./Wrap";
import QuantumReadinessSection from "./QuantumReadinessSection";
import AtomDivider from "./AtomDivider";
import { QuantZenMark } from "./QuantZenMark";
import FooterSecurityGraphic from "./FooterSecurityGraphic";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";
import { FOOTER_I18N } from "../i18n/footerLinks";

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
  "block cursor-pointer py-2 sm:py-1.5 text-sm text-slate-600 hover:text-indigo-600 transition-colors";

const footerHeadingClass =
  "mb-3 font-mono text-[11px] tracking-[0.12em] text-slate-400 uppercase";

const ctaButtonClass =
  "inline-flex items-center justify-center px-[18px] py-[9px] rounded-[9px] bg-gradient-to-br from-sky-500 to-indigo-500 !text-white text-[13.5px] font-semibold no-underline whitespace-nowrap border-none cursor-pointer shadow-[0_4px_18px_rgba(99,102,241,0.30),inset_0_1px_0_rgba(255,255,255,0.14)] transition-[transform,box-shadow] duration-[180ms] ease-out hover:shadow-[0_6px_22px_rgba(99,102,241,0.38),inset_0_1px_0_rgba(255,255,255,0.14)]";

export default function Footer() {
  const { lang, tr } = useLanguage();
  const f = tr.footer;
  const links = FOOTER_I18N[lang] || FOOTER_I18N.en;

  return (
    <footer className="bg-white pb-10">
      <QuantumReadinessSection />

      <AtomDivider from="#ffffff" to="#ffffff" />

      <Wrap>
        {/* Top Row: Left Brand Summary + Right Animated Security Telemetry Graphic (Zero Empty Whitespace) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 pt-[52px] pb-10 border-b border-slate-100">
          <div className="lg:col-span-5">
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
              {f.desc}
            </p>
            <p className="mt-2.5 font-mono text-[12px] text-slate-500">
              {f.patentLine}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="https://x.com/quant_zen"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="QuantZen on X"
                className="grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-slate-200 text-slate-500 transition-colors hover:border-indigo-500 hover:text-indigo-600"
              >
                <XIcon />
              </a>
              <a
                href="https://www.linkedin.com/company/quantzen009/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="QuantZen on LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-slate-200 text-slate-500 transition-colors hover:border-indigo-500 hover:text-indigo-600"
              >
                <LinkedInIcon />
              </a>
              <span className="h-4 w-px bg-slate-200 mx-0.5" aria-hidden="true" />
              <LanguageSwitcher direction="up" align="left" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <FooterSecurityGraphic
              labels={{
                title: f.graphicTitle,
                status: f.graphicStatus,
                nodes: f.graphicNodes,
              }}
            />
          </div>
        </div>

        {/* Sitemap Row: Full-Width 5-Column Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 pt-10">
          <div>
            <h5 className={footerHeadingClass}>{f.headings.platform}</h5>
            {links.platform.map((link) => (
              <Link key={link.to} className={footerLinkClass} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>

          <div>
            <h5 className={footerHeadingClass}>{f.headings.solutions}</h5>
            {links.solutions.map((link) => (
              <Link key={link.to} className={footerLinkClass} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>

          <div>
            <h5 className={footerHeadingClass}>{f.headings.knowledge}</h5>
            {links.knowledge.map((link) => (
              <Link key={link.to} className={footerLinkClass} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>

          <div>
            <h5 className={footerHeadingClass}>{f.headings.company}</h5>
            {links.company.map((link) => (
              <Link key={link.to} className={footerLinkClass} to={link.to}>
                {link.label}
              </Link>
            ))}
            {links.legal.map((link) => (
              <Link key={link.to} className={footerLinkClass} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>

          <div>
            <h5 className={footerHeadingClass}>{f.headings.engage}</h5>
            <div className="flex flex-col gap-2.5">
              <Link className={ctaButtonClass} to="/contact">
                {f.cta}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-5.5 font-mono text-[12.5px] leading-relaxed text-slate-500">
          <p>{f.legal}</p>
        </div>
      </Wrap>
    </footer>
  );
}
