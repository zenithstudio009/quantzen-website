import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import { SAMPLE_CBOM_FINDINGS } from "../data/pqcReferenceData";
import { trackEvent } from "../lib/analytics";

export default function CbomExplorerTool() {
  const [severityFilter, setSeverityFilter] = useState("ALL");
  const [repos, setRepos] = useState(12);
  const [apis, setApis] = useState(18);
  const [binaries, setBinaries] = useState(6);

  const visibleFindings = SAMPLE_CBOM_FINDINGS.filter((f) =>
    severityFilter === "ALL" ? true : f.severity === severityFilter
  );

  const effortEstimate = useMemo(() => {
    const manualDays = Math.round(repos * 3.5 + apis * 1.5 + binaries * 4);
    const quantzenDays = Math.max(2, Math.round(repos * 0.35 + apis * 0.25 + binaries * 0.5));
    return { manualDays, quantzenDays };
  }, [repos, apis, binaries]);

  const downloadCbomTemplate = () => {
    const template = {
      bomFormat: "CycloneDX",
      specVersion: "1.6",
      serialNumber: "urn:uuid:00000000-0000-4000-8000-000000000001",
      version: 1,
      metadata: {
        timestamp: "2026-11-27T00:00:00Z",
        tools: [{ vendor: "QuantNexus Technology Private Limited", name: "QuantZen CBOM Starter Template" }],
      },
      components: SAMPLE_CBOM_FINDINGS.map((item) => ({
        type: "cryptographic-asset",
        name: item.asset,
        cryptoProperties: {
          assetType: "algorithm",
          algorithmProperties: {
            primitive: item.primitive,
            parameterSetIdentifier: item.algorithm,
            classicalSecurityLevel: item.secBits,
          },
        },
        properties: [
          { name: "quantzen:quantumExposure", value: item.quantumExposure },
          { name: "quantzen:agilityFinding", value: item.agilityFinding },
          { name: "quantzen:custodyStatus", value: item.custodyStatus },
          { name: "quantzen:recommendedRoute", value: item.recommendedRoute },
        ],
      })),
    };
    const blob = new Blob([JSON.stringify(template, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "quantzen-cyclonedx-1.6-cbom-template.json";
    a.click();
    URL.revokeObjectURL(url);
    trackEvent("cbom_template_download", { format: "cyclonedx_1_6_json" });
  };

  return (
    <>
      <PageMeta
        path="/tools/cbom-explorer"
        title="CycloneDX CBOM Explorer & Migration Calculator | QuantZen"
        exactTitle={true}
        description="Inspect a synthetic CycloneDX 1.6 CBOM with /cbom/agility and CWE-338 findings, download CBOM JSON and PQC Migration Checklists, and estimate migration effort."
        breadcrumbs={[
          { name: "Tools", path: "/tools" },
          { name: "CBOM Explorer", path: "/tools/cbom-explorer" },
        ]}
      />

      <Section className="bg-white">
        <Wrap>
          <div className="mx-auto max-w-[1040px]">
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 font-mono text-[11px] text-slate-500">
              <Link to="/" className="hover:text-indigo-600 no-underline">Home</Link>
              <span>/</span>
              <Link to="/tools" className="hover:text-indigo-600 no-underline">Tools</Link>
              <span>/</span>
              <span className="text-indigo-600">CycloneDX CBOM Explorer</span>
            </nav>

            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-[30px] sm:text-[38px] font-bold text-slate-900 leading-tight">
                  Synthetic CycloneDX 1.6 CBOM Explorer &amp; Migration Planner
                </h1>
                <p className="mt-2.5 max-w-[720px] text-[15.5px] leading-relaxed text-slate-600">
                  Interactive demonstration using synthetic banking and firmware telemetry (zero customer
                  data). Filter Shor, buffer agility, key custody, and CWE-338 findings or download our
                  CycloneDX 1.6 CBOM starter template.
                </p>
              </div>
              <button
                type="button"
                onClick={downloadCbomTemplate}
                className="rounded-lg bg-indigo-600 px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-indigo-700 cursor-pointer border-0"
              >
                Download CBOM Template (.json) ↓
              </button>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {["ALL", "Critical", "High", "Low"].map((sev) => (
                <button
                  key={sev}
                  type="button"
                  onClick={() => setSeverityFilter(sev)}
                  className={`min-h-[40px] rounded-full px-4 py-2 font-mono text-[12px] font-semibold cursor-pointer border ${
                    severityFilter === sev
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300"
                  }`}
                >
                  {sev === "ALL" ? `All Findings (${SAMPLE_CBOM_FINDINGS.length})` : sev}
                </button>
              ))}
            </div>

            <p className="sm:hidden mt-4 mb-1.5 font-mono text-[11px] text-slate-500">
              ← Swipe table horizontally to inspect all findings →
            </p>
            <div className="mt-2 sm:mt-5 overflow-x-auto rounded-2xl border border-slate-200 [-webkit-overflow-scrolling:touch]">
              <table className="w-full min-w-[700px] border-collapse text-left text-[13px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Asset &amp; Layer</th>
                    <th className="px-4 py-3 font-semibold">Detected Primitive</th>
                    <th className="px-4 py-3 font-semibold">Agility / Custody Finding</th>
                    <th className="px-4 py-3 font-semibold">Recommended Route</th>
                    <th className="px-4 py-3 font-semibold">Severity</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleFindings.map((f, idx) => (
                    <tr key={f.id} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/80"}>
                      <td className="px-4 py-3.5">
                        <div className="font-mono font-semibold text-slate-900">{f.asset}</div>
                        <div className="text-[11.5px] text-slate-500">{f.layer}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-semibold text-indigo-700">{f.algorithm}</div>
                        <div className="font-mono text-[11px] text-slate-500">{f.quantumExposure}</div>
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">
                        <div>{f.agilityFinding}</div>
                        <div className="font-mono text-[11px] text-slate-500 mt-0.5">Custody: {f.custodyStatus}</div>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[12px] text-emerald-700">{f.recommendedRoute}</td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                            f.severity === "Critical"
                              ? "bg-rose-50 text-rose-700 border border-rose-200"
                              : f.severity === "High"
                              ? "bg-amber-50 text-amber-800 border border-amber-200"
                              : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          }`}
                        >
                          {f.severity}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-10 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-4 sm:p-7">
              <h2 className="text-[20px] font-bold text-slate-900">
                Cryptographic Discovery Effort Planner (Illustrative)
              </h2>
              <p className="mt-1 text-[13.5px] text-slate-600">
                Estimate manual spreadsheet/audit discovery days versus automated AST + binary + cloud CBOM tooling. Actual timelines depend on codebase complexity and change-control windows.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-4 max-[760px]:grid-cols-1">
                <div>
                  <label htmlFor="calc-repos" className="block font-mono text-[11px] font-semibold uppercase text-slate-600">
                    Code Repositories ({repos})
                  </label>
                  <input
                    id="calc-repos"
                    type="range"
                    min={1}
                    max={100}
                    value={repos}
                    onChange={(e) => setRepos(Number(e.target.value))}
                    className="mt-2 w-full h-9 accent-indigo-600 cursor-pointer"
                  />
                </div>
                <div>
                  <label htmlFor="calc-apis" className="block font-mono text-[11px] font-semibold uppercase text-slate-600">
                    External / Internal APIs ({apis})
                  </label>
                  <input
                    id="calc-apis"
                    type="range"
                    min={1}
                    max={100}
                    value={apis}
                    onChange={(e) => setApis(Number(e.target.value))}
                    className="mt-2 w-full h-9 accent-indigo-600 cursor-pointer"
                  />
                </div>
                <div>
                  <label htmlFor="calc-bins" className="block font-mono text-[11px] font-semibold uppercase text-slate-600">
                    Vendor Binaries / Firmware ({binaries})
                  </label>
                  <input
                    id="calc-bins"
                    type="range"
                    min={0}
                    max={50}
                    value={binaries}
                    onChange={(e) => setBinaries(Number(e.target.value))}
                    className="mt-2 w-full h-9 accent-indigo-600 cursor-pointer"
                  />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 max-[640px]:grid-cols-1">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="font-mono text-[11px] uppercase text-slate-500">Manual Interview &amp; Spreadsheet Baseline</p>
                  <p className="mt-1 text-[26px] font-bold text-slate-900">~{effortEstimate.manualDays} engineering days</p>
                </div>
                <div className="rounded-xl border border-indigo-200 bg-slate-900 p-4 text-white">
                  <p className="font-mono text-[11px] uppercase text-sky-300">Automated QuantZen™ CBOM Discovery</p>
                  <p className="mt-1 text-[26px] font-bold text-white">~{effortEstimate.quantzenDays} engineering days</p>
                </div>
              </div>
            </div>
          </div>
        </Wrap>
      </Section>
    </>
  );
}
