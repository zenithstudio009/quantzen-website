import { Link, useParams } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import CtaBand from "../components/CtaBand";
import NotFound from "./NotFound";
import { KNOWLEDGE_ARTICLES } from "../data/knowledgeData";
import { getRouteMeta } from "../seo/routeMeta";
import { parseIsoDate } from "../seo/dateUtils";

export default function KnowledgeArticle({ slug: propSlug }) {
  const { slug: paramSlug } = useParams();
  const slug = propSlug || paramSlug;
  const article = KNOWLEDGE_ARTICLES.find(
    (a) =>
      a.slug === slug &&
      !a.private &&
      !a.noindex &&
      !/draft|private|hidden|unpublished/i.test(String(a.status || ""))
  );
  if (!article) return <NotFound />;

  const meta = getRouteMeta(article.path) || {
    path: article.path,
    title: `${article.title} | QuantZen`,
    description: article.summary,
    breadcrumbs: [
      { name: "Knowledge Hub", path: "/knowledge" },
      { name: article.title, path: article.path },
    ],
  };
  const datePublished = meta.datePublished || parseIsoDate(article.publishedAt) || undefined;
  const dateModified = meta.dateModified || parseIsoDate(article.updatedAt) || datePublished;

  return (
    <>
      <PageMeta
        path={article.path}
        title={meta.title}
        exactTitle={true}
        description={meta.description}
        ogType="article"
        schemaType="TechArticle"
        authorKey="ashish"
        datePublished={datePublished}
        dateModified={dateModified}
        headline={article.title}
        breadcrumbs={meta.breadcrumbs}
      />

      <Section className="bg-white">
        <Wrap>
          <article className="mx-auto max-w-[840px]">
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-500">
              <Link to="/" className="hover:text-indigo-600 no-underline">Home</Link>
              <span>/</span>
              <Link to="/knowledge" className="hover:text-indigo-600 no-underline">Knowledge Hub</Link>
              <span>/</span>
              <span className="text-indigo-600">{article.clusterName}</span>
            </nav>

            <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-indigo-700">
              {article.clusterName}
            </span>

            <h1 className="mt-4 text-[30px] sm:text-[40px] font-bold leading-[1.15] text-slate-900">
              {article.title}
            </h1>

            <p className="mt-4 text-[17px] leading-relaxed text-slate-600">
              {article.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-y border-slate-200 py-3.5 font-mono text-[12px] text-slate-600">
              <span>
                <strong>Author:</strong> {article.author} ({article.authorRole})
              </span>
              <span>·</span>
              <span>
                <strong>Technical Reviewer:</strong> {article.reviewer} ({article.reviewerRole})
              </span>
              <span>·</span>
              <span>Published {article.publishedAt} · Updated {article.updatedAt}</span>
            </div>

            {/* Responsive Technical Architecture Flow Diagram (Vertical Cards on Mobile, SVG on Tablet/Desktop) */}
            <div className="my-8 rounded-2xl border border-indigo-100 bg-slate-50 p-4 sm:p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo-700 mb-3">
                Technical Flow Diagram · {article.diagramTitle}
              </p>

              {/* Mobile Vertical Stepper */}
              <ol className="sm:hidden flex flex-col items-center gap-2 list-none p-0 m-0">
                {article.diagramSteps.map((step, i) => {
                  const isLast = i === article.diagramSteps.length - 1;
                  return (
                    <li key={step} className="w-full flex flex-col items-center">
                      <div
                        className={`w-full rounded-xl border px-4 py-3 text-center text-[13.5px] font-bold leading-snug ${
                          isLast
                            ? "border-indigo-600 bg-indigo-600 text-white"
                            : "border-indigo-300 bg-white text-slate-900"
                        }`}
                      >
                        <span
                          className={`mr-1.5 font-mono text-[11px] ${
                            isLast ? "text-indigo-200" : "text-indigo-600"
                          }`}
                        >
                          0{i + 1}
                        </span>
                        {step}
                      </div>
                      {!isLast && (
                        <span aria-hidden="true" className="my-1 text-indigo-500 font-bold text-sm leading-none">
                          ↓
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>

              {/* Desktop / Tablet Horizontal SVG Diagram */}
              <svg
                viewBox="0 0 820 96"
                className="hidden sm:block w-full h-auto"
                role="img"
                aria-label={article.diagramTitle}
              >
                {article.diagramSteps.map((step, i) => {
                  const x = 12 + i * 204;
                  return (
                    <g key={step}>
                      <rect
                        x={x}
                        y="16"
                        width="180"
                        height="64"
                        rx="12"
                        fill={i === article.diagramSteps.length - 1 ? "#4f46e5" : "#ffffff"}
                        stroke="#6366f1"
                        strokeWidth="1.5"
                      />
                      <text
                        x={x + 90}
                        y="53"
                        textAnchor="middle"
                        fontSize="12.5"
                        fontWeight="700"
                        fontFamily="Inter, system-ui, sans-serif"
                        fill={i === article.diagramSteps.length - 1 ? "#ffffff" : "#0f172a"}
                      >
                        {step}
                      </text>
                      {i < article.diagramSteps.length - 1 && (
                        <path
                          d={`M${x + 184} 48 L${x + 200} 48`}
                          stroke="#6366f1"
                          strokeWidth="2"
                          markerEnd="url(#qzArrow)"
                        />
                      )}
                    </g>
                  );
                })}
                <defs>
                  <marker id="qzArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <path d="M0,0 L6,3 L0,6 Z" fill="#6366f1" />
                  </marker>
                </defs>
              </svg>
            </div>

            <div className="space-y-8">
              {article.sections.map((sec) => (
                <section key={sec.heading}>
                  <h2 className="text-[22px] font-bold text-slate-900 mb-3">{sec.heading}</h2>
                  <div className="space-y-3 text-[15.5px] leading-[1.75] text-slate-700">
                    {sec.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {sec.code && (
                    <div className="mt-4">
                      <p className="sm:hidden mb-1.5 font-mono text-[10.5px] text-slate-500">
                        ← Swipe code horizontally →
                      </p>
                      <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-[12px] sm:text-[12.5px] leading-relaxed text-sky-200 [-webkit-overflow-scrolling:touch]">
                        <code>{sec.code}</code>
                      </pre>
                    </div>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <h2 className="text-[17px] font-bold text-slate-900">Primary Standards &amp; Official Sources</h2>
              <ul className="mt-3 space-y-2">
                {article.references.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] font-semibold text-indigo-700 hover:underline no-underline"
                    >
                      {ref.label} ({ref.url}) ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-6">
              <h2 className="text-[17px] font-bold text-slate-900">Related Resources &amp; Tools</h2>
              <div className="mt-3 flex flex-wrap gap-3">
                {article.related.map((rel) => (
                  <Link
                    key={rel.to}
                    to={rel.to}
                    className="rounded-lg border border-indigo-200 bg-white px-4 py-2 text-[13.5px] font-semibold text-indigo-700 no-underline hover:bg-indigo-600 hover:text-white transition-colors"
                  >
                    {rel.label} →
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <CtaBand
                eyebrow="QuantZen™ Enterprise Briefing"
                heading="Apply these practices inside your own trust perimeter."
                body="Schedule a private evaluation of QuantZen's CycloneDX CBOM, fixed-buffer agility scoring, and sandboxed PQC migration engine."
                ctaLabel={`${article.cta.label} →`}
              />
            </div>
          </article>
        </Wrap>
      </Section>
    </>
  );
}
