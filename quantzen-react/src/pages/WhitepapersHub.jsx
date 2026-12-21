import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Download,
  ExternalLink,
  ArrowRight,
  Calendar,
  Clock,
  BookOpen,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import CtaBand from "../components/CtaBand";
import { WHITEPAPERS } from "../data/whitepapersData";
import { useWhitepaperDownload } from "../context/WhitepaperDownloadContext";

const ALL_TOPICS = ["All", ...Array.from(new Set(WHITEPAPERS.flatMap((wp) => wp.topics)))];

export default function WhitepapersHub() {
  const [activeTopic, setActiveTopic] = useState("All");
  const { openDownloadModal } = useWhitepaperDownload();

  const latest = WHITEPAPERS[0];
  const filtered =
    activeTopic === "All"
      ? WHITEPAPERS
      : WHITEPAPERS.filter((wp) => wp.topics.includes(activeTopic));

  return (
    <>
      <PageMeta
        path="/resources/whitepapers"
        title="Published Whitepapers on PQC, CBOM & IoT Security | QuantZen"
        exactTitle={true}
        description="Browse QuantZen's published whitepapers on Post-Quantum Cryptography, CycloneDX CBOM for IoT manufacturers, EU CRA compliance, and enterprise quantum readiness."
        breadcrumbs={[{ name: "Published Whitepapers", path: "/resources/whitepapers" }]}
      />

      {/* Executive Publications Hero */}
      <Section className="bg-[#071B35] text-white border-b border-[#1262C5]/30">
        <Wrap>
          <div className="mx-auto max-w-[980px]">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8DE4FA]">
                <FileText size={13} className="text-[#13BCE5]" />
                QuantZen Knowledge Series &middot; {WHITEPAPERS.length} Published Whitepapers
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-emerald-200">
                <Sparkles size={12} />
                Updated Continuously
              </span>
            </div>

            <h1 className="font-disp text-[32px] sm:text-[44px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
              Published Whitepapers &amp; Research Briefings
            </h1>

            <p className="mt-4 max-w-[740px] text-[16.5px] leading-relaxed text-slate-200">
              Open-access technical whitepapers and 5-page threat briefings authored by the
              QuantNexus Technology Research Team on Post-Quantum Cryptography, Cryptographic Bills
              of Materials (CBOM), connected hardware security, and live cyber threat awareness.
              Read online or download print-ready A4 PDF editions via verified email delivery.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={latest.path}
                className="inline-flex items-center gap-2 rounded-full bg-[#13BCE5] hover:bg-[#3ad0f4] px-5 py-2.5 min-h-[44px] text-[14px] font-semibold text-[#071B35] no-underline transition-colors"
              >
                <span>Read Latest: Whitepaper {latest.number}</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/knowledge"
                className="inline-flex items-center gap-2 rounded-full border border-sky-300/40 bg-white/10 hover:bg-white/20 px-5 py-2.5 min-h-[44px] text-[14px] font-semibold text-white no-underline transition-colors"
              >
                <BookOpen size={15} className="text-[#13BCE5]" />
                <span>Explore Resource Knowledge Hub</span>
              </Link>
              <Link
                to="/tools/quantum-readiness-assessment"
                className="inline-flex items-center gap-2 rounded-full border border-slate-500/70 bg-transparent hover:border-sky-300 px-5 py-2.5 min-h-[44px] text-[14px] font-semibold text-slate-200 hover:text-white no-underline transition-colors"
              >
                <span>Free Readiness Assessment</span>
              </Link>
            </div>
          </div>
        </Wrap>
      </Section>

      {/* Featured Latest Whitepaper */}
      <Section tight className="bg-white border-b border-slate-100">
        <Wrap>
          <div className="mx-auto max-w-[1040px]">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-600">
                Latest Release &middot; Whitepaper {latest.number}
              </span>
              <span className="h-px flex-1 bg-slate-200" />
            </div>

            <article className="overflow-hidden rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-[#F8FBFF] via-white to-indigo-50/40 p-6 sm:p-8 shadow-[0_10px_34px_rgba(79,70,229,0.08)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="rounded-full bg-[#071B35] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#8DE4FA]">
                      Whitepaper {latest.number}
                    </span>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-emerald-700">
                      New Release
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-slate-500 ml-1">
                      <Calendar size={13} className="text-indigo-500" />
                      {latest.edition}
                    </span>
                  </div>

                  <h2 className="font-disp text-[24px] sm:text-[31px] font-bold text-[#071B35] leading-tight m-0">
                    <Link
                      to={latest.path}
                      className="text-[#071B35] hover:text-indigo-700 no-underline transition-colors"
                    >
                      {latest.title}
                    </Link>
                  </h2>

                  <p className="mt-2 text-[15.5px] font-medium text-[#1262C5]">
                    {latest.subtitle}
                  </p>

                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    {latest.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {latest.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-indigo-100 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-700"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      to={latest.path}
                      className="inline-flex items-center gap-2 rounded-full bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 min-h-[44px] text-[14px] font-semibold text-white no-underline shadow-sm transition-colors"
                    >
                      <span>View Whitepaper</span>
                      <ArrowRight size={15} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openDownloadModal(latest, "hub_featured_download")}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white hover:border-indigo-400 hover:text-indigo-700 px-5 py-2.5 min-h-[44px] text-[14px] font-semibold text-slate-800 cursor-pointer transition-colors"
                    >
                      <Download size={15} />
                      <span>Download PDF ({latest.pdfSizeLabel})</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-[#DCE6F2] bg-white p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1262C5] mb-3">
                    Inside Whitepaper {latest.number}
                  </p>
                  <ul className="space-y-2.5 text-[13.5px] leading-relaxed text-slate-700 m-0 p-0 list-none">
                    {latest.highlights.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 size={15} className="text-teal-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[12px] font-mono text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} className="text-indigo-500" />
                      {latest.readTime} &middot; {latest.pageCount} pages
                    </span>
                    <button
                      type="button"
                      onClick={() => openDownloadModal(latest, "hub_featured_open")}
                      className="inline-flex items-center gap-1 font-semibold text-[#1262C5] bg-transparent border-0 p-0 cursor-pointer hover:underline"
                    >
                      Get PDF via Email <ExternalLink size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </Wrap>
      </Section>

      {/* Complete Whitepapers Library */}
      <Section className="bg-white">
        <Wrap>
          <div className="mx-auto max-w-[1040px]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-600 mb-1">
                  Complete Publication Archive
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] m-0">
                  All Published Whitepapers ({filtered.length})
                </h2>
              </div>
              <p className="text-[13.5px] text-slate-500 m-0">
                New whitepapers are added regularly across PQC, CBOM, and enterprise security.
              </p>
            </div>

            {/* Topic Filter Pills */}
            <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter whitepapers by topic">
              {ALL_TOPICS.map((topic) => {
                const active = activeTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setActiveTopic(topic)}
                    className={`rounded-full px-3.5 py-2 min-h-[40px] text-[12.5px] font-semibold transition-colors cursor-pointer border ${
                      active
                        ? "bg-[#071B35] text-white border-[#071B35]"
                        : "bg-white text-slate-700 border-slate-200 hover:border-indigo-400 hover:text-indigo-700"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
              {filtered.map((wp) => (
                <article
                  key={wp.slug}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_rgba(15,23,42,0.05)] hover:border-indigo-300 transition-colors"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="rounded-full border border-indigo-200 bg-indigo-50/80 px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-indigo-700">
                        Whitepaper {wp.number}
                      </span>
                      <span className="font-mono text-[11.5px] text-slate-500">
                        {wp.publishedAt} &middot; {wp.pageCount} pages
                      </span>
                    </div>

                    <h3 className="font-disp text-[21px] font-bold text-[#071B35] leading-snug m-0">
                      <Link
                        to={wp.path}
                        className="text-[#071B35] hover:text-indigo-700 no-underline transition-colors"
                      >
                        {wp.title}
                      </Link>
                    </h3>

                    <p className="mt-1.5 text-[13.5px] font-medium text-[#1262C5]">{wp.subtitle}</p>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">{wp.summary}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {wp.topics.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-slate-50 border border-slate-200 px-2.5 py-0.5 font-mono text-[10.5px] text-slate-600"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to={wp.path}
                      className="inline-flex items-center gap-1.5 min-h-[40px] text-[14px] font-semibold text-indigo-700 no-underline hover:underline"
                    >
                      <span>Read Whitepaper</span>
                      <ArrowRight size={14} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openDownloadModal(wp, "hub_card_download")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 hover:border-indigo-400 hover:text-indigo-700 px-3.5 py-2 min-h-[40px] text-[12.5px] font-semibold text-slate-700 cursor-pointer transition-colors"
                    >
                      <Download size={13} />
                      <span>PDF ({wp.pdfSizeLabel})</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Separate Resource Links Band */}
            <div className="mb-14 rounded-2xl border border-[#DCE6F2] bg-[#F8FBFF] p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1262C5] m-0">
                  Looking for Deep-Dive Engineering Guides?
                </p>
                <h3 className="mt-1 font-disp text-[20px] font-bold text-[#071B35] m-0">
                  Explore the PQC Resource Knowledge Hub &amp; Interactive Tools
                </h3>
                <p className="mt-1.5 text-[14px] text-slate-600 m-0">
                  Access 8 technical knowledge clusters, sample CycloneDX 1.6 CBOMs, and our free
                  ML-KEM / ML-DSA byte-size comparator.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  to="/knowledge"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#071B35] hover:bg-[#1262C5] px-5 py-2.5 min-h-[44px] text-[13.5px] font-semibold text-white no-underline transition-colors"
                >
                  <span>Resource Knowledge Hub</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white hover:border-indigo-400 px-5 py-2.5 min-h-[44px] text-[13.5px] font-semibold text-slate-800 no-underline transition-colors"
                >
                  <span>Free PQC Tools</span>
                </Link>
              </div>
            </div>

            <CtaBand
              eyebrow="QuantZen™ Research & Advisory"
              heading="Want a private briefing on any whitepaper topic?"
              body="Connect with our Bengaluru cryptography engineering team for tailored CBOM assessments, IoT firmware reviews, and PQC roadmapping."
              ctaLabel="Request Technical Briefing →"
            />
          </div>
        </Wrap>
      </Section>
    </>
  );
}
