import { useState } from "react";
import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import { NIST_STANDARDS_DIRECTORY } from "../data/pqcReferenceData";

export default function NistReferenceTool() {
  const [query, setQuery] = useState("");
  const [jurisdiction, setJurisdiction] = useState("ALL");

  const filtered = NIST_STANDARDS_DIRECTORY.filter((item) => {
    const matchesJurisdiction =
      jurisdiction === "ALL" || item.jurisdiction.toLowerCase().includes(jurisdiction.toLowerCase());
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.code.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q);
    return matchesJurisdiction && matchesQuery;
  });

  return (
    <>
      <PageMeta
        path="/tools/nist-pqc-reference"
        title="NIST PQC Standards & Global Mandate Reference | QuantZen"
        exactTitle={true}
        description="Searchable technical reference for NIST FIPS 203, FIPS 204, FIPS 205, NIST IR 8547, IETF hybrid drafts, RBI Q-SAFE, DPDP Rules, CNSA 2.0, and EU CRA."
        breadcrumbs={[
          { name: "Tools", path: "/tools" },
          { name: "NIST PQC Reference", path: "/tools/nist-pqc-reference" },
        ]}
      />

      <Section className="bg-white">
        <Wrap>
          <div className="mx-auto max-w-[980px]">
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 font-mono text-[11px] text-slate-500">
              <Link to="/" className="hover:text-indigo-600 no-underline">Home</Link>
              <span>/</span>
              <Link to="/tools" className="hover:text-indigo-600 no-underline">Tools</Link>
              <span>/</span>
              <span className="text-indigo-600">NIST PQC Standards Reference Centre</span>
            </nav>

            <h1 className="text-[30px] sm:text-[38px] font-bold text-slate-900 leading-tight">
              NIST PQC Standards &amp; Global Mandate Reference Centre
            </h1>
            <p className="mt-3 max-w-[740px] text-[15.5px] leading-relaxed text-slate-600">
              Verified standards, transition schedules, and regional compliance milestones across
              NIST, OWASP CycloneDX, India (RBI Q-SAFE / DPDP), US (CNSA 2.0), EU (CRA), and UK (NCSC).
            </p>

            <div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search FIPS 203, ML-KEM, RBI, DPDP, CRA..."
                aria-label="Search PQC standards and mandates"
                className="w-full sm:flex-1 sm:min-w-[240px] min-h-[44px] rounded-xl border border-slate-300 px-4 py-2.5 text-base sm:text-sm text-slate-900 outline-none focus:border-indigo-500"
              />
              <select
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value)}
                aria-label="Filter by jurisdiction"
                className="w-full sm:w-auto min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900"
              >
                <option value="ALL">All Jurisdictions</option>
                <option value="Global">Global / Standards</option>
                <option value="India">India</option>
                <option value="United States">United States</option>
                <option value="European Union">European Union</option>
                <option value="United Kingdom">United Kingdom</option>
              </select>
            </div>

            <div className="mt-6 space-y-4">
              {filtered.map((item) => (
                <article
                  key={item.code}
                  className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-indigo-200 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-lg bg-indigo-50 border border-indigo-200 px-2.5 py-1 font-mono text-[12px] font-bold text-indigo-700">
                        {item.code}
                      </span>
                      <h2 className="text-[17px] font-bold text-slate-900">{item.title}</h2>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-semibold text-slate-700">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">{item.summary}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] font-mono text-slate-500">
                    <span>{item.category} · {item.jurisdiction}</span>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-indigo-600 hover:underline no-underline"
                    >
                      Official Source ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Wrap>
      </Section>
    </>
  );
}
