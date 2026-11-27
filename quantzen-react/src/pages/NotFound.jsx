import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";

export default function NotFound() {
  return (
    <>
      <PageMeta
        title="Page Not Found (404)"
        description="The requested page on QuantZen could not be found."
        path="/404"
        noindex={true}
      />
      <Section className="bg-white">
        <Wrap>
          <div className="mx-auto max-w-[640px] py-16 text-center">
            <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-700">
              HTTP 404 · Not Found
            </span>
            <h1 className="mt-5 text-[34px] font-bold text-slate-900">
              The requested page does not exist.
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
              Explore the QuantZen™ platform, our Post-Quantum Cryptography Knowledge Hub, or
              run a free client-side Quantum Readiness Assessment.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/"
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white no-underline hover:bg-indigo-700"
              >
                Return Home
              </Link>
              <Link
                to="/knowledge"
                className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 no-underline hover:border-indigo-300 hover:text-indigo-700"
              >
                Browse Knowledge Hub
              </Link>
              <Link
                to="/tools"
                className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 no-underline hover:border-indigo-300 hover:text-indigo-700"
              >
                Open Free PQC Tools
              </Link>
            </div>
          </div>
        </Wrap>
      </Section>
    </>
  );
}
