import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAnalyticsConsent, initAnalytics, setAnalyticsConsent } from "../lib/analytics";

export default function ConsentBanner() {
  const [consent, setConsent] = useState("granted");

  useEffect(() => {
    const current = getAnalyticsConsent();
    setConsent(current);
    if (current === "granted") {
      initAnalytics();
    }
  }, []);

  if (consent !== "unset") return null;

  const choose = (value) => {
    setAnalyticsConsent(value);
    setConsent(value);
  };

  return (
    <aside
      aria-label="Cookie and analytics preferences"
      className="fixed bottom-4 right-4 left-4 lg:left-[256px] z-40 mx-auto max-w-[680px] rounded-2xl border border-indigo-200/80 bg-white/95 backdrop-blur-md p-4 shadow-[0_18px_48px_rgba(15,23,42,0.16)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div className="text-[12.5px] leading-relaxed text-slate-600">
        <strong className="text-slate-900">Privacy &amp; Analytics Preferences:</strong>{" "}
        QuantZen™ uses essential cookies for site security and optional, PII-free analytics to
        measure organic documentation utility.{" "}
        <Link to="/cookie" className="font-semibold text-indigo-600 hover:underline">
          Cookie Policy
        </Link>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-semibold text-slate-600 hover:border-slate-300 cursor-pointer"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-indigo-700 cursor-pointer border-0"
        >
          Accept Analytics
        </button>
      </div>
    </aside>
  );
}
