import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, FileText } from "lucide-react";
import { QuantZenMark } from "./QuantZenMark";
import FooterSecurityGraphic from "./FooterSecurityGraphic";
import { useLanguage } from "../i18n/LanguageContext";

const MARQUEE_ICONS = [
  {
    src: "/badge-iso9001.png",
    alt: "ISO 9001:2015 Certified",
    width: 579,
    height: 216,
  },
  {
    src: "/badge-iso27001.png",
    alt: "ISO/IEC 27001:2022 Certified",
    width: 635,
    height: 216,
  },
  {
    src: "/badge-patent.png",
    alt: "Indian Patent Pending 202641078837",
    width: 591,
    height: 216,
  },
  {
    src: "/badge-dpiit.png",
    alt: "DPIIT Startup India Recognized (Certificate No. DIPP285619)",
    width: 645,
    height: 216,
  },
];

function MarqueeTrackSet({ keyPrefix, ariaHidden = false }) {
  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className="qz-marquee-group flex items-center shrink-0 gap-7 pr-7 sm:gap-10 sm:pr-10 lg:gap-14 lg:pr-14"
    >
      {MARQUEE_ICONS.map((item, idx) => (
        <img
          key={`${keyPrefix}-${idx}`}
          src={item.src}
          alt={ariaHidden ? "" : item.alt}
          width={item.width}
          height={item.height}
          loading="eager"
          className="h-[64px] sm:h-[84px] lg:h-[104px] w-auto max-w-none object-contain shrink-0 select-none transition-transform duration-200 hover:scale-105"
        />
      ))}
    </div>
  );
}

export default function AnimatedHero() {
  const { tr } = useLanguage();
  const h = tr.hero;

  return (
    <section className="relative overflow-hidden bg-white border-b border-slate-100">
      {/* Subtle Clean Ambient Tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[560px] w-[680px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(99,102,241,0.10), rgba(14,165,233,0.08), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-[1220px] px-4 sm:px-8 pt-3.5 sm:pt-8 pb-6">
        {/* Top-Right Separate Resource Knowledge Hub & Published Whitepapers Pill Buttons */}
        <div className="flex flex-wrap justify-start sm:justify-end items-center gap-2 sm:gap-2.5 mb-3 sm:mb-5">
          <Link
            to="/knowledge"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-indigo-200/90 bg-white/95 hover:border-indigo-500 hover:bg-indigo-50/70 px-3 sm:px-4 py-1.5 sm:py-2 text-[11.5px] sm:text-[12.5px] font-semibold text-indigo-700 no-underline shadow-[0_4px_14px_rgba(79,70,229,0.08)] transition-all hover:-translate-y-0.5"
          >
            <BookOpen size={14} className="text-indigo-600 shrink-0" />
            <span>{h.knowledgeHubCta || "Resource Knowledge Hub"}</span>
            <ArrowRight size={13} className="text-indigo-500 shrink-0" />
          </Link>
          <Link
            to="/resources/whitepapers"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-sky-300/90 bg-gradient-to-r from-indigo-50/90 to-sky-50/90 hover:border-indigo-500 hover:from-indigo-100/80 hover:to-sky-100/80 px-3 sm:px-4 py-1.5 sm:py-2 text-[11.5px] sm:text-[12.5px] font-semibold text-[#071B35] no-underline shadow-[0_4px_14px_rgba(14,165,233,0.12)] transition-all hover:-translate-y-0.5"
          >
            <FileText size={14} className="text-[#1262C5] shrink-0" />
            <span>{h.whitepapersCta || "Published Whitepapers"}</span>
            <ArrowRight size={13} className="text-[#1262C5] shrink-0" />
          </Link>
        </div>

        {/* Clean 2-Column Wiz-Style Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-8">
          {/* Left Column: Crisp Headline + Value Prop + Dual CTA */}
          <div className="order-1 lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3 sm:px-3.5 py-1 mb-3.5 sm:mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 shrink-0" />
              <span className="font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.08em] text-indigo-700">
                {h.patentBadge}
              </span>
            </div>

            <h1 className="font-disp text-[30px] sm:text-[44px] lg:text-[46px] font-bold tracking-[-0.03em] leading-[1.1] text-slate-950 m-0">
              {h.headlineLead}{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg, #4f46e5, #0284c7, #0d9488)",
                }}
              >
                {h.headlineHighlight}
              </span>
            </h1>

            <p className="mt-3.5 sm:mt-5 text-[15px] sm:text-[17px] leading-[1.6] sm:leading-[1.65] text-slate-600 max-w-[540px]">
              {h.subPrefix} <strong className="font-semibold text-slate-900">QuantNexus Technology Private Limited</strong>,{" "}
              <strong className="font-semibold text-slate-900"><QuantZenMark tmClassName="text-indigo-600" /></strong> {h.subBody}
            </p>

            <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 hover:bg-indigo-700 px-5 sm:px-6 py-2.5 sm:py-3 text-[14px] font-semibold text-white no-underline shadow-[0_8px_22px_rgba(79,70,229,0.28)] transition-all hover:-translate-y-0.5"
              >
                {h.ctaPrimary}
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/product"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white hover:border-indigo-400 hover:text-indigo-700 px-5 sm:px-6 py-2.5 sm:py-3 text-[14px] font-semibold text-slate-800 no-underline transition-all"
              >
                {h.ctaSecondary}
              </Link>
            </div>

            <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 sm:gap-y-2 text-[12px] sm:text-[12.5px] font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-teal-600 shrink-0" />
                {h.feat1}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-teal-600 shrink-0" />
                {h.feat2}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-teal-600 shrink-0" />
                {h.feat3}
              </span>
            </div>
          </div>

          {/* Right Column: Transparent Animated PNG Security Graphic (Full Unclipped Wording) */}
          <div className="order-3 lg:order-2 lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full">
              <FooterSecurityGraphic
                labels={{
                  title: tr.footer.graphicTitle,
                  status: tr.footer.graphicStatus,
                  nodes: tr.footer.graphicNodes,
                }}
              />
            </div>
          </div>

          {/* Wiz-Style Left-to-Right Animated ISO & Credential Scroller */}
          <div
            className="order-2 lg:order-3 lg:col-span-12 w-full min-w-0 overflow-hidden py-3 sm:py-4 lg:mt-2 lg:pt-5 lg:pb-0 border-y border-slate-200/80 lg:border-b-0"
            aria-label="Certifications and Credentials"
          >
            <div className="qz-marquee-wrap relative flex w-full overflow-hidden py-1">
              {/* Left & Right Soft Edge Fade Masks */}
              <div
                aria-hidden="true"
                className="qz-marquee-fade pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-16 lg:w-24 bg-gradient-to-r from-white to-transparent"
              />
              <div
                aria-hidden="true"
                className="qz-marquee-fade pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-16 lg:w-24 bg-gradient-to-l from-white to-transparent"
              />

              <MarqueeTrackSet keyPrefix="set-a" />
              <MarqueeTrackSet keyPrefix="set-b" ariaHidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
