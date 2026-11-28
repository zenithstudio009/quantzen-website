import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import CtaBand from "../components/CtaBand";
import { KNOWLEDGE_ARTICLES, KNOWLEDGE_CLUSTERS, PRIORITY_24_ROADMAP } from "../data/knowledgeData";

export default function KnowledgeHub() {
  return (
    <>
      <PageMeta
        path="/knowledge"
        title="Post-Quantum Cryptography Knowledge Hub | QuantZen"
        exactTitle={true}
        description="Eight interconnected technical clusters covering Post-Quantum Cryptography, NIST FIPS 203/204/205, CycloneDX CBOM, Crypto-Agility, Agentic AI, and Engineering Research."
        breadcrumbs={[{ name: "Knowledge Hub", path: "/knowledge" }]}
      />

      <Section className="bg-[#07071a] text-white">
        <Wrap>
          <div className="mx-auto max-w-[940px]">
            <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo-200">
              PQC Knowledge Hub · 8 Interconnected Clusters
            </span>
            <h1 className="mt-4 text-[32px] sm:text-[42px] font-bold leading-tight text-white">
              Enterprise Post-Quantum Cryptography &amp; Crypto-Agility Knowledge Hub
            </h1>
            <p className="mt-4 max-w-[760px] text-[16.5px] leading-relaxed text-slate-300">
              Technically reviewed architecture guides, NIST FIPS 203/204/205 references, CBOM
              implementation patterns, and sector readiness playbooks authored by QuantNexus
              engineers.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/resources/whitepapers/understanding-post-quantum-cryptography"
                className="rounded-lg bg-[#13BCE5] px-5 py-2.5 text-sm font-semibold text-[#071B35] no-underline hover:bg-sky-300"
              >
                Read Whitepaper 001: The Quantum Era →
              </Link>
              <a
                href="/QuantNexus_QuantZen_Cybersecurity_Paper_v1.0.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-sky-400/50 bg-white/10 px-5 py-2.5 text-sm font-semibold text-sky-100 no-underline hover:border-[#13BCE5] hover:text-white"
              >
                QuantNexus &amp; QuantZen™ Cybersecurity Paper (PDF) ↗
              </a>
              <Link
                to="/tools/quantum-readiness-assessment"
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white no-underline hover:bg-indigo-700"
              >
                Take Readiness Assessment →
              </Link>
              <Link
                to="/tools/cbom-explorer"
                className="rounded-lg border border-slate-600 px-5 py-2.5 text-sm font-semibold text-slate-200 no-underline hover:border-sky-400 hover:text-white"
              >
                Inspect Sample CycloneDX CBOM
              </Link>
            </div>
          </div>
        </Wrap>
      </Section>

      <Section className="bg-white">
        <Wrap>
          <div className="mx-auto max-w-[1040px]">
            <h2 className="text-[26px] font-bold text-slate-900 mb-6">
              Eight Topic Clusters
            </h2>
            <div className="grid grid-cols-2 gap-5 max-[820px]:grid-cols-1 mb-16">
              {KNOWLEDGE_CLUSTERS.map((cluster) => (
                <div
                  key={cluster.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-[0_4px_18px_rgba(99,102,241,0.05)]"
                >
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-600">
                      Cluster {cluster.number}
                    </span>
                    <h3 className="mt-1.5 text-[19px] font-bold text-slate-900">{cluster.name}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{cluster.summary}</p>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <Link
                      to={cluster.primaryPath}
                      className="text-[13.5px] font-semibold text-indigo-700 no-underline hover:underline"
                    >
                      Read Primary Guide →
                    </Link>
                    <Link
                      to={cluster.productLink.to}
                      className="font-mono text-[12px] text-slate-500 no-underline hover:text-indigo-600"
                    >
                      {cluster.productLink.label}
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-[26px] font-bold text-slate-900 mb-5">
              Published Primary Guides ({KNOWLEDGE_ARTICLES.length})
            </h2>
            <div className="grid grid-cols-3 gap-5 max-[960px]:grid-cols-2 max-[640px]:grid-cols-1 mb-16">
              {KNOWLEDGE_ARTICLES.map((art) => (
                <article
                  key={art.slug}
                  className="rounded-2xl border border-indigo-100 bg-slate-50/70 p-5 flex flex-col justify-between hover:border-indigo-300 transition-colors"
                >
                  <div>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-indigo-600">
                      {art.clusterName}
                    </span>
                    <h3 className="mt-2 text-[17px] font-bold text-slate-900 leading-snug">
                      <Link to={art.path} className="text-slate-900 no-underline hover:text-indigo-700">
                        {art.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{art.summary}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between text-[12px] font-mono text-slate-500">
                    <span>By {art.author}</span>
                    <Link to={art.path} className="font-semibold text-indigo-700 no-underline hover:underline">
                      Read →
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mb-14">
              <h2 className="text-[22px] font-bold text-slate-900 mb-2">
                24-Resource Technical Publishing Programme
              </h2>
              <p className="text-[14px] text-slate-600 mb-5">
                Every article enters public indexing only after engineering accuracy and standard-version review.
              </p>
              <p className="sm:hidden mb-1.5 font-mono text-[11px] text-slate-500">
                ← Swipe table horizontally →
              </p>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 [-webkit-overflow-scrolling:touch]">
                <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      <th className="px-4 py-3 font-semibold">#</th>
                      <th className="px-4 py-3 font-semibold">Resource Title</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRIORITY_24_ROADMAP.map((item, idx) => (
                      <tr key={item.num} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/80"}>
                        <td className="px-4 py-2.5 font-mono text-slate-500">{String(item.num).padStart(2, "0")}</td>
                        <td className="px-4 py-2.5 font-medium text-slate-900">
                          {item.to ? (
                            <Link to={item.to} className="text-indigo-700 font-semibold no-underline hover:underline">
                              {item.title}
                            </Link>
                          ) : (
                            item.title
                          )}
                        </td>
                        <td className="px-4 py-2.5">
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                              item.status === "Published"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-slate-100 text-slate-600 border border-slate-200"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <CtaBand
              eyebrow="Speak With QuantNexus Engineering"
              heading="Need guidance on CBOM discovery, buffer agility, or PQC compliance?"
              body="Book a private technical session with our Bengaluru cryptography and security engineering team."
              ctaLabel="Speak to a Security Specialist →"
            />
          </div>
        </Wrap>
      </Section>
    </>
  );
}
