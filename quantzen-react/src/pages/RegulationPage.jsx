import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import CtaBand from "../components/CtaBand";
import { REGULATIONS_DATA } from "../data/solutionsData";
import { getRouteMeta } from "../seo/routeMeta";

export default function RegulationPage({ slug }) {
  const data = REGULATIONS_DATA[slug];
  if (!data) return null;

  const meta = getRouteMeta(data.path) || {
    path: data.path,
    title: data.h1,
    description: data.lead,
    breadcrumbs: [],
  };

  return (
    <>
      <PageMeta
        path={data.path}
        title={meta.title}
        exactTitle={true}
        description={meta.description}
        breadcrumbs={meta.breadcrumbs}
      />

      <Section className="bg-white">
        <Wrap>
          <div className="mx-auto max-w-[940px]">
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-500">
              <Link to="/" className="hover:text-indigo-600 no-underline">Home</Link>
              <span>/</span>
              <Link to="/whynow" className="hover:text-indigo-600 no-underline">Why Now</Link>
              <span>/</span>
              <span className="text-indigo-600">{data.countryLabel}</span>
            </nav>

            <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo-700">
              {data.countryLabel}
            </span>
            <h1 className="mt-4 text-[30px] sm:text-[38px] font-bold leading-tight text-slate-900">
              {data.h1}
            </h1>
            <p className="mt-4 max-w-[760px] text-[16.5px] leading-relaxed text-slate-600">
              {data.lead}
            </p>

            <div className="mt-10 space-y-5">
              {data.authorities.map((auth) => (
                <article
                  key={auth.name}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_18px_rgba(99,102,241,0.05)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-[20px] font-bold text-slate-900">{auth.name}</h2>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                          auth.statusKind === "mandatory"
                            ? "bg-rose-50 text-rose-700 border border-rose-200"
                            : "bg-indigo-50 text-indigo-700 border border-indigo-200"
                        }`}
                      >
                        {auth.status}
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-semibold text-slate-700">
                        {auth.date}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">{auth.summary}</p>
                  <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3 text-[13.5px] text-slate-700">
                    <strong className="text-indigo-700">How QuantZen™ Supports Readiness:</strong>{" "}
                    {auth.quantzenFit}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <h2 className="text-[17px] font-bold text-slate-900">Primary Regulatory &amp; Standards References</h2>
              <p className="mt-1 text-[13px] text-slate-600">
                Verify the latest applicable mandate text before legal or compliance sign-off. Implementing standardized PQC algorithms supports readiness and does not independently confer statutory certification.
              </p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {data.sources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-indigo-700 no-underline hover:border-indigo-300"
                    >
                      {src.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12">
              <CtaBand
                eyebrow="Jurisdictional Readiness"
                heading="Assess your systems against global PQC mandates."
                body="Run our free client-side Quantum Readiness Assessment or book a private architecture briefing with QuantNexus."
                ctaLabel="Request a Technical Evaluation →"
              />
            </div>
          </div>
        </Wrap>
      </Section>
    </>
  );
}
