import { Link } from "react-router-dom";
import { Lock, Download, Mail, CheckCircle2, ArrowLeft, ShieldCheck } from "lucide-react";
import Section from "./Section";
import Wrap from "./Wrap";
import { useWhitepaperDownload } from "../context/WhitepaperDownloadContext";

export default function WhitepaperContentGate({ whitepaper, children }) {
  const { openDownloadModal, isWhitepaperUnlocked } = useWhitepaperDownload();

  if (!whitepaper || isWhitepaperUnlocked(whitepaper.slug)) {
    return children;
  }

  return (
    <Section className="bg-white border-b border-slate-100">
      <Wrap>
        <div className="mx-auto max-w-[920px]">
          <div className="rounded-3xl border border-[#DCE6F2] bg-gradient-to-br from-[#F8FBFF] via-white to-sky-50/40 p-6 sm:p-10 shadow-[0_12px_36px_rgba(7,27,53,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1262C5]/25 bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1262C5]">
                <Lock size={13} className="text-[#1262C5]" />
                <span>Full {whitepaper.pageCount}-Page Publication Locked</span>
              </span>
              <Link
                to="/resources/whitepapers"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1262C5] hover:underline no-underline"
              >
                <ArrowLeft size={14} />
                <span>All Published Whitepapers</span>
              </Link>
            </div>

            <h2 className="font-disp text-[24px] sm:text-[32px] font-bold text-[#071B35] leading-tight m-0">
              Complete the Verification Form to Unlock &amp; Download Whitepaper{" "}
              {whitepaper.number}
            </h2>

            <p className="mt-4 text-[15.5px] leading-relaxed text-[#243247] m-0">
              {whitepaper.summary}
            </p>

            {Array.isArray(whitepaper.highlights) && whitepaper.highlights.length > 0 && (
              <div className="mt-6 rounded-2xl border border-[#DCE6F2] bg-white p-5 sm:p-6">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1262C5] mb-3.5 mt-0">
                  What You Will Receive Inside Whitepaper {whitepaper.number}
                </p>
                <ul className="space-y-2.5 text-[14px] leading-relaxed text-[#243247] list-none m-0 p-0">
                  {whitepaper.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-teal-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {whitepaper.audience && (
                  <p className="mt-4 pt-3.5 border-t border-slate-100 text-[12.5px] text-slate-600 mb-0">
                    <strong className="text-[#071B35]">Prepared for:</strong> {whitepaper.audience}
                  </p>
                )}
              </div>
            )}

            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="button"
                onClick={() => openDownloadModal(whitepaper, `wp${whitepaper.number}_gate_cta`)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#13BCE5] to-[#1262C5] hover:opacity-95 px-7 py-3.5 min-h-[48px] text-[15px] font-semibold text-white border-0 cursor-pointer shadow-[0_10px_28px_rgba(18,98,197,0.28)] transition-opacity"
              >
                <Download size={17} />
                <span>
                  Unlock Full Whitepaper &amp; Download PDF ({whitepaper.pdfSizeLabel})
                </span>
              </button>

              <Link
                to="/tools/quantum-readiness-assessment"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white hover:border-[#1262C5] px-5 py-3 min-h-[48px] text-[14px] font-semibold text-[#071B35] no-underline transition-colors"
              >
                <span>Take Free Readiness Check</span>
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Mail size={14} className="text-[#1262C5]" />
                Sent straight to your email inbox
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#1262C5]" />
                Captcha-protected instant PDF download &amp; email delivery
              </span>
            </div>
          </div>
        </div>
      </Wrap>
    </Section>
  );
}
