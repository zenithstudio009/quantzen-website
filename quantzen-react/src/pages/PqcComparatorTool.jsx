import { useState } from "react";
import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import { PQC_ALGORITHMS } from "../data/pqcReferenceData";

export default function PqcComparatorTool() {
  const [bufferSize, setBufferSize] = useState(256);
  const [mtuSize, setMtuSize] = useState(128);
  const [filterType, setFilterType] = useState("ALL");

  const filtered = PQC_ALGORITHMS.filter((alg) => {
    if (filterType === "PQC") return alg.quantumSafe;
    if (filterType === "CLASSICAL") return !alg.quantumSafe;
    return true;
  });

  return (
    <>
      <PageMeta
        path="/tools/pqc-algorithm-comparator"
        title="ML-KEM, ML-DSA, SLH-DSA & RSA/ECC Comparator | QuantZen"
        exactTitle={true}
        description="Interactive comparison of NIST FIPS 203, 204, and 205 key, ciphertext, and signature byte sizes against RSA/ECC, fixed buffers, and 128B/1500B network MTUs."
        breadcrumbs={[
          { name: "Tools", path: "/tools" },
          { name: "PQC Algorithm Comparator", path: "/tools/pqc-algorithm-comparator" },
        ]}
      />

      <Section className="bg-white">
        <Wrap>
          <div className="mx-auto max-w-[1020px]">
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 font-mono text-[11px] text-slate-500">
              <Link to="/" className="hover:text-indigo-600 no-underline">Home</Link>
              <span>/</span>
              <Link to="/tools" className="hover:text-indigo-600 no-underline">Tools</Link>
              <span>/</span>
              <span className="text-indigo-600">PQC Algorithm &amp; Buffer Comparator</span>
            </nav>

            <h1 className="text-[30px] sm:text-[38px] font-bold text-slate-900 leading-tight">
              RSA, ECC, ML-KEM, ML-DSA &amp; SLH-DSA Size &amp; Buffer Comparator
            </h1>
            <p className="mt-3 max-w-[780px] text-[15.5px] leading-relaxed text-slate-600">
              Compare exact NIST FIPS 203/204/205 byte footprints against classical algorithms and
              simulate fixed-buffer overflows (<span className="font-mono text-[13px]">/cbom/agility</span>)
              plus packet fragmentation across constrained MTUs.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 max-[760px]:grid-cols-1 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-4 sm:p-5">
              <div>
                <label htmlFor="buf-input" className="block font-mono text-[11px] font-semibold uppercase text-slate-600">
                  Simulated Fixed Buffer (Bytes)
                </label>
                <input
                  id="buf-input"
                  type="number"
                  min={32}
                  max={32768}
                  value={bufferSize}
                  onChange={(e) => setBufferSize(Math.max(1, Number(e.target.value) || 64))}
                  className="mt-1.5 w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-base sm:text-sm text-slate-900"
                />
                <p className="mt-1 text-[11.5px] text-slate-500">e.g. char buf[256] or uint8_t sig[64]</p>
              </div>

              <div>
                <label htmlFor="mtu-select" className="block font-mono text-[11px] font-semibold uppercase text-slate-600">
                  Network Link MTU (Bytes)
                </label>
                <select
                  id="mtu-select"
                  value={mtuSize}
                  onChange={(e) => setMtuSize(Number(e.target.value))}
                  className="mt-1.5 w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-base sm:text-sm text-slate-900"
                >
                  <option value={128}>128 B (IEEE 802.15.4 / Constrained IoT)</option>
                  <option value={512}>512 B (Legacy DTLS / Embedded)</option>
                  <option value={1500}>1500 B (Standard Ethernet)</option>
                </select>
              </div>

              <div>
                <label htmlFor="alg-filter" className="block font-mono text-[11px] font-semibold uppercase text-slate-600">
                  Algorithm Filter
                </label>
                <select
                  id="alg-filter"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="mt-1.5 w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-base sm:text-sm text-slate-900"
                >
                  <option value="ALL">All Classical + NIST PQC</option>
                  <option value="PQC">NIST PQC Only (FIPS 203/204/205)</option>
                  <option value="CLASSICAL">Classical Baselines Only</option>
                </select>
              </div>
            </div>

            <p className="sm:hidden mt-5 mb-1.5 font-mono text-[11px] text-slate-500">
              ← Swipe table horizontally to compare all columns →
            </p>
            <div className="mt-2 sm:mt-6 overflow-x-auto rounded-2xl border border-slate-200 [-webkit-overflow-scrolling:touch]">
              <table className="w-full min-w-[640px] border-collapse text-left text-[13.5px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Algorithm</th>
                    <th className="px-4 py-3 font-semibold">Standard</th>
                    <th className="px-4 py-3 font-semibold">Public Key</th>
                    <th className="px-4 py-3 font-semibold">CT / Signature</th>
                    <th className="px-4 py-3 font-semibold">Buffer ({bufferSize}B) Check</th>
                    <th className="px-4 py-3 font-semibold">Fragments ({mtuSize}B MTU)</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((alg, idx) => {
                    const maxArtifact = Math.max(alg.publicKeyBytes, alg.artifactBytes);
                    const overflows = maxArtifact > bufferSize;
                    const frames = Math.ceil((alg.publicKeyBytes + alg.artifactBytes) / mtuSize);
                    return (
                      <tr key={alg.id} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/80"}>
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {alg.name}
                          <div className="font-mono text-[11px] font-normal text-slate-500">{alg.securityCat}</div>
                        </td>
                        <td className="px-4 py-3 font-mono text-[12px] text-indigo-700">{alg.standard}</td>
                        <td className="px-4 py-3 font-mono">{alg.publicKeyBytes.toLocaleString()} B</td>
                        <td className="px-4 py-3 font-mono">{alg.artifactBytes.toLocaleString()} B</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                              overflows
                                ? "bg-rose-50 text-rose-700 border border-rose-200"
                                : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            }`}
                          >
                            {overflows ? `OVERFLOW (+${maxArtifact - bufferSize}B)` : "FITS"}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-slate-700">{frames} frame(s)</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="max-w-[620px]">
                <h2 className="text-[17px] font-bold text-slate-900">
                  Detect fixed-buffer overflows automatically across your codebase
                </h2>
                <p className="mt-1 text-[13.5px] text-slate-600">
                  QuantZen&apos;s <span className="font-mono">/cbom/agility</span> engine flags{" "}
                  <span className="font-mono">char[]</span>, <span className="font-mono">uint8_t[]</span>,{" "}
                  <span className="font-mono">ByteBuffer</span>, and <span className="font-mono">Buffer.alloc</span>{" "}
                  allocations offline inside your trust perimeter.
                </p>
              </div>
              <Link
                to="/platform/crypto-agility"
                className="rounded-lg bg-indigo-600 px-4 py-2.5 text-[13.5px] font-semibold text-white no-underline hover:bg-indigo-700"
              >
                Explore Crypto-Agility Engine →
              </Link>
            </div>
          </div>
        </Wrap>
      </Section>
    </>
  );
}
