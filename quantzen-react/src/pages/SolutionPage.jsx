import { Fragment, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import CtaBand from "../components/CtaBand";
import ProductAnimatedVisual from "../components/ProductAnimatedVisual";
import { SOLUTIONS_DATA } from "../data/solutionsData";
import { SOLUTION_CATALOG_BY_SLUG } from "../data/solutionCatalogData";
import { getRouteMeta } from "../seo/routeMeta";

function AnimatedSolutionStages({ steps, title }) {
  const stepRefs = useRef([]);
  const lineRefs = useRef([]);

  useEffect(() => {
    if (!steps?.length) return undefined;
    const STEP_MS = 520;
    const PAUSE_MS = 1200;
    let cancelled = false;
    const timers = [];

    function schedule(fn, ms) {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
    }

    function clearAll() {
      stepRefs.current.forEach((el) => el?.classList.remove("lit"));
      lineRefs.current.forEach((el) => el?.classList.remove("lit"));
    }

    function tick(i) {
      stepRefs.current[i]?.classList.add("lit");
      if (i > 0) lineRefs.current[i - 1]?.classList.add("lit");
      if (i < steps.length - 1) {
        schedule(() => tick(i + 1), STEP_MS);
      } else {
        schedule(() => {
          clearAll();
          schedule(() => tick(0), 300);
        }, PAUSE_MS);
      }
    }

    schedule(() => tick(0), 350);
    return () => {
      cancelled = true;
      timers.forEach(window.clearTimeout);
    };
  }, [steps]);

  if (!steps?.length) return null;

  return (
    <div className="qzp-wrap mb-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(109,94,245,0.10) 0%, transparent 70%)",
          animation: "qzpBlob 4.5s ease-in-out infinite",
        }}
      />
      <p className="qzp-eyebrow">{title} · Animated Solution Workflow</p>

      <div className="relative z-10 grid grid-cols-1 md:flex md:items-stretch gap-3 md:gap-0">
        {steps.map((st, idx) => (
          <Fragment key={st.code}>
            <div
              ref={(el) => (stepRefs.current[idx] = el)}
              className={`qzp-node flex-1 min-w-0 p-4 ${idx % 2 === 1 ? "highlight" : ""}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[10px] font-bold tracking-[0.08em] text-[#6D5EF5]">
                    {st.code}
                  </span>
                  <span className="qzp-badge">Step {idx + 1}</span>
                </div>
                <h3 className="text-[15px] font-bold text-[#161B33] leading-snug m-0">{st.title}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#64748B] m-0">{st.detail}</p>
              </div>
            </div>
            {idx < steps.length - 1 && (
              <div className="hidden md:flex qzp-conn-h" aria-hidden="true">
                <div ref={(el) => (lineRefs.current[idx] = el)} className="qzp-line-h" />
              </div>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export default function SolutionPage({ slug }) {
  const data = SOLUTIONS_DATA[slug] || SOLUTION_CATALOG_BY_SLUG[slug];
  if (!data) return null;

  const meta = getRouteMeta(data.path) || {
    path: data.path,
    title: data.seoTitle || data.h1,
    description: data.seoDescription || data.lead,
    breadcrumbs: [],
    schemaType: "WebPage",
  };

  return (
    <>
      <PageMeta
        path={data.path}
        title={meta.title}
        exactTitle={true}
        description={meta.description}
        breadcrumbs={meta.breadcrumbs}
        schemaType={meta.schemaType}
        softwareName={meta.softwareName}
        faqs={data.faqs}
      />

      <Section className="bg-[#07071a] text-white border-b border-indigo-500/20">
        <Wrap>
          <div className="mx-auto max-w-[1040px]">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-400"
            >
              <Link to="/" className="hover:text-sky-300 no-underline">
                Home
              </Link>
              <span>/</span>
              <Link to="/use-cases" className="hover:text-sky-300 no-underline">
                Solutions
              </Link>
              <span>/</span>
              <span className="text-sky-300">{data.name || data.eyebrow}</span>
            </nav>

            <div className={data.visualType ? "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" : ""}>
              <div className={data.visualType ? "lg:col-span-7" : "max-w-[920px]"}>
                <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo-200">
                  {data.eyebrow}
                </span>
                <h1 className="mt-4 text-[30px] sm:text-[40px] font-bold leading-[1.14] text-white">
                  {data.h1}
                </h1>
                <p className="mt-4 max-w-[760px] text-[16px] sm:text-[16.5px] leading-relaxed text-slate-300">
                  {data.lead}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    to={data.primaryCta.to}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 px-6 py-3 min-h-[44px] text-sm font-semibold text-white no-underline shadow-[0_10px_28px_rgba(99,102,241,0.35)] hover:brightness-110 transition-all"
                  >
                    <span>{data.primaryCta.label}</span>
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    to={data.secondaryCta.to}
                    className="inline-flex items-center rounded-full border border-slate-600 px-5 py-3 min-h-[44px] text-sm font-semibold text-slate-200 no-underline hover:border-sky-400 hover:text-white transition-colors"
                  >
                    {data.secondaryCta.label}
                  </Link>
                </div>
              </div>

              {data.visualType && (
                <div className="lg:col-span-5">
                  <ProductAnimatedVisual visualType={data.visualType} />
                </div>
              )}
            </div>
          </div>
        </Wrap>
      </Section>

      <Section className="bg-white">
        <Wrap>
          <div className="mx-auto max-w-[1040px]">
            <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1 mb-14">
              {data.highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded-2xl border border-indigo-100 bg-slate-50/70 p-5"
                >
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-indigo-600">
                    {h.label}
                  </p>
                  <p className="mt-1.5 text-[20px] font-bold text-slate-900">{h.value}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{h.detail}</p>
                </div>
              ))}
            </div>

            {data.pipelineSteps && (
              <AnimatedSolutionStages steps={data.pipelineSteps} title={data.name || data.eyebrow} />
            )}

            <div className="grid grid-cols-2 gap-8 max-[820px]:grid-cols-1 mb-14">
              {data.sections.map((sec) => (
                <article
                  key={sec.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_4px_20px_rgba(15,23,42,0.03)]"
                >
                  <h2 className="text-[21px] font-bold text-slate-900 leading-snug">{sec.title}</h2>
                  <p className="mt-3 text-[15px] leading-[1.7] text-slate-600">{sec.body}</p>
                </article>
              ))}
            </div>

            <div className="mb-14">
              <h2 className="text-[24px] font-bold text-slate-900 mb-4">
                Technical Capabilities &amp; Scope
              </h2>
              <p className="sm:hidden mb-1.5 font-mono text-[11px] text-slate-500">
                ← Swipe table horizontally →
              </p>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 [-webkit-overflow-scrolling:touch]">
                <table className="w-full min-w-[560px] border-collapse text-left text-[13.5px] sm:text-[14px]">
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Module / Target</th>
                      <th className="px-5 py-3.5 font-semibold">Technical Coverage</th>
                      <th className="px-5 py-3.5 font-semibold">Engineering Outcome</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.capabilitiesTable.map(([col1, col2, col3], idx) => (
                      <tr key={col1} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/80"}>
                        <td className="px-5 py-3.5 font-semibold text-slate-900">{col1}</td>
                        <td className="px-5 py-3.5 font-mono text-[12.5px] text-indigo-700">{col2}</td>
                        <td className="px-5 py-3.5 text-slate-600">{col3}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-[13px] leading-relaxed text-amber-900">
                <strong>Operational Boundary:</strong> {data.boundaryNote}
              </p>
            </div>

            <div className="mb-14 grid grid-cols-2 gap-6 max-[820px]:grid-cols-1">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <h2 className="text-[18px] font-bold text-slate-900 mb-3">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {data.faqs.map((faq) => (
                    <div key={faq.q}>
                      <h3 className="text-[14.5px] font-semibold text-slate-900">{faq.q}</h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-6">
                <h2 className="text-[18px] font-bold text-slate-900 mb-3">
                  Related Technical Resources
                </h2>
                <ul className="space-y-2.5 list-none p-0 m-0">
                  {data.relatedLinks.map((lnk) => (
                    <li key={lnk.to}>
                      <Link
                        to={lnk.to}
                        className="inline-flex items-center gap-2 text-[14px] font-semibold text-indigo-700 hover:underline no-underline"
                      >
                        <ArrowRight size={14} />
                        <span>{lnk.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <CtaBand
              eyebrow="Enterprise Evaluation"
              heading="Walk through QuantZen™ inside your own security perimeter."
              body="Request a live sandbox demonstration, schedule a Quantum Readiness Assessment, or speak directly with our engineering team."
              ctaLabel="Schedule a Quantum Readiness Assessment →"
            />
          </div>
        </Wrap>
      </Section>
    </>
  );
}
