import { useState, useEffect, useCallback, useRef } from "react";
import {
  X,
  Download,
  ExternalLink,
  Mail,
  ShieldCheck,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileText,
} from "lucide-react";
import { trackEvent } from "../lib/analytics";
import { useWhitepaperDownload } from "../context/WhitepaperDownloadContext";

function triggerBrowserDownload(url, filename) {
  if (typeof document === "undefined" || !url) return;
  const link = document.createElement("a");
  link.href = url;
  if (filename) link.setAttribute("download", filename);
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function WhitepaperDownloadModal({ request, onClose }) {
  const whitepaper = request?.whitepaper || null;
  const source = request?.source || "whitepapers";
  const apiBase = import.meta.env.VITE_API_URL || "";
  const { markUnlocked } = useWhitepaperDownload();

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    captchaAnswer: "",
    website: "",
  });
  const [captcha, setCaptcha] = useState({
    challengeToken: "",
    imageDataUri: "",
    loading: false,
    error: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [unlockedResult, setUnlockedResult] = useState(null);

  const nameInputRef = useRef(null);

  const loadCaptcha = useCallback(async () => {
    setCaptcha((prev) => ({ ...prev, loading: true, error: "" }));
    try {
      const res = await fetch(`${apiBase}/api/whitepaper-download/captcha`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok || !data.success || !data.challengeToken || !data.imageDataUri) {
        throw new Error(data.message || "Unable to load security verification.");
      }
      setCaptcha({
        challengeToken: data.challengeToken,
        imageDataUri: data.imageDataUri,
        loading: false,
        error: "",
      });
    } catch (err) {
      setCaptcha({
        challengeToken: "",
        imageDataUri: "",
        loading: false,
        error: err.message || "Security verification service unavailable right now.",
      });
    }
  }, [apiBase]);

  useEffect(() => {
    if (!whitepaper) return undefined;

    setForm({
      name: "",
      email: "",
      company: "",
      captchaAnswer: "",
      website: "",
    });
    setSubmitError("");
    setUnlockedResult(null);
    loadCaptcha();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [whitepaper, loadCaptcha, onClose]);

  if (!whitepaper) return null;

  const handleFieldChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = form.name.trim();
    const cleanEmail = form.email.trim();
    const cleanAnswer = form.captchaAnswer.trim();

    if (cleanName.length < 2) {
      setSubmitError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setSubmitError("Please enter a valid Email ID.");
      return;
    }
    if (!captcha.challengeToken) {
      setSubmitError("Security captcha is still loading. Please refresh and try again.");
      return;
    }
    if (!cleanAnswer) {
      setSubmitError("Please solve the security captcha before downloading.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch(`${apiBase}/api/whitepaper-download`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          company: form.company.trim(),
          whitepaperSlug: whitepaper.slug,
          whitepaperNumber: whitepaper.number,
          source,
          captchaToken: captcha.challengeToken,
          captchaAnswer: cleanAnswer,
          website: form.website,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        if (data.captchaFailed) {
          setForm((prev) => ({ ...prev, captchaAnswer: "" }));
          loadCaptcha();
        }
        throw new Error(data.message || "Unable to verify download request.");
      }

      const finalDownloadUrl = data.downloadUrl || whitepaper.pdfUrl;
      const finalFilename = data.filename || whitepaper.pdfFilename;

      trackEvent("whitepaper_download_verified", {
        whitepaper_number: whitepaper.number,
        whitepaper_slug: whitepaper.slug,
        source,
      });

      markUnlocked(whitepaper.slug);

      setUnlockedResult({
        name: cleanName,
        email: cleanEmail,
        downloadUrl: finalDownloadUrl,
        filename: finalFilename,
        userEmailSent: Boolean(data.userEmailSent),
        message: data.message,
      });

      triggerBrowserDownload(finalDownloadUrl, finalFilename);
    } catch (err) {
      setSubmitError(
        err.message ||
          "Unable to process your request right now. Please email ashish.janghel@quantzenpqc.com."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whitepaper-download-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[520px] rounded-2xl border border-slate-200 bg-white shadow-[0_24px_70px_rgba(7,27,53,0.38)] overflow-hidden my-auto">
        {/* Top Navy Header */}
        <div className="bg-[#071B35] text-white px-6 py-5 pr-12">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close whitepaper download modal"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white cursor-pointer transition-colors"
          >
            <X size={17} />
          </button>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#8DE4FA] mb-2.5">
            <FileText size={12} className="text-[#13BCE5]" />
            <span>
              Whitepaper {whitepaper.number} &middot; {whitepaper.pageCount || 15} Pages (
              {whitepaper.pdfSizeLabel})
            </span>
          </div>

          <h2
            id="whitepaper-download-modal-title"
            className="font-disp text-[20px] sm:text-[22px] font-bold leading-snug text-white m-0"
          >
            {unlockedResult ? "Your Whitepaper PDF Is Ready" : "Get This Whitepaper PDF"}
          </h2>
          <p className="mt-1.5 text-[13px] text-sky-100/90 leading-snug m-0 line-clamp-2">
            {whitepaper.title}
          </p>
        </div>

        {/* Body */}
        <div className="p-6">
          {unlockedResult ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 flex items-start gap-3">
                <CheckCircle2 size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[14.5px] font-semibold text-emerald-950 m-0">
                    Verification Complete
                  </p>
                  <p className="mt-1 text-[13.5px] text-emerald-900 leading-relaxed m-0">
                    {unlockedResult.userEmailSent
                      ? `We sent a copy to ${unlockedResult.email} and shared a notification with QuantZen Research (ashish.janghel@quantzenpqc.com). Your PDF download has also started.`
                      : `Your download is unlocked and QuantZen Research (ashish.janghel@quantzenpqc.com) has been notified for ${unlockedResult.email}. Click below if your browser did not start saving automatically.`}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={unlockedResult.downloadUrl}
                  download={unlockedResult.filename}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#13BCE5] hover:bg-[#3ad0f4] px-5 py-3 min-h-[46px] text-[14px] font-semibold text-[#071B35] no-underline transition-colors"
                >
                  <Download size={16} />
                  <span>Download PDF ({whitepaper.pdfSizeLabel})</span>
                </a>
                <a
                  href={unlockedResult.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white hover:border-indigo-400 px-5 py-3 min-h-[46px] text-[14px] font-semibold text-slate-800 no-underline transition-colors"
                >
                  <span>Open in Tab</span>
                  <ExternalLink size={14} />
                </a>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[13px] font-semibold text-slate-500 hover:text-slate-900 bg-transparent border-0 cursor-pointer"
                >
                  Close window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <p className="text-[13.5px] text-slate-600 leading-relaxed m-0">
                Enter your Name and Email ID and complete the security verification to download the
                PDF and receive a copy directly in your inbox.
              </p>

              {/* Honeypot anti-bot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="wp-website">Website</label>
                <input
                  id="wp-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleFieldChange("website")}
                />
              </div>

              <div>
                <label
                  htmlFor="wp-fullname"
                  className="block text-[13px] font-semibold text-slate-800 mb-1.5"
                >
                  Full Name <span className="text-rose-600">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="wp-fullname"
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleFieldChange("name")}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-[#1262C5] focus:outline-none focus:ring-2 focus:ring-[#1262C5]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="wp-email"
                  className="block text-[13px] font-semibold text-slate-800 mb-1.5"
                >
                  Email / Work Email ID <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <Mail
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="wp-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@organization.com"
                    value={form.email}
                    onChange={handleFieldChange("email")}
                    className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3.5 py-2.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-[#1262C5] focus:outline-none focus:ring-2 focus:ring-[#1262C5]/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="wp-company"
                  className="block text-[13px] font-semibold text-slate-800 mb-1.5"
                >
                  Organization / Company <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  id="wp-company"
                  name="company"
                  type="text"
                  placeholder="Your company or institution"
                  value={form.company}
                  onChange={handleFieldChange("company")}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-[#1262C5] focus:outline-none focus:ring-2 focus:ring-[#1262C5]/20"
                />
              </div>

              {/* Captcha Verification */}
              <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#071B35]">
                    <ShieldCheck size={14} className="text-[#1262C5]" />
                    Security Captcha Verification <span className="text-rose-600">*</span>
                  </span>
                  <button
                    type="button"
                    onClick={loadCaptcha}
                    disabled={captcha.loading}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#1262C5] hover:underline bg-transparent border-0 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw size={12} className={captcha.loading ? "animate-spin" : ""} />
                    <span>Refresh</span>
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="flex items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5 min-h-[60px] sm:w-[236px] shrink-0">
                    {captcha.loading ? (
                      <span className="inline-flex items-center gap-1.5 text-[12px] text-slate-500">
                        <Loader2 size={14} className="animate-spin" />
                        Loading captcha...
                      </span>
                    ) : captcha.imageDataUri ? (
                      <img
                        src={captcha.imageDataUri}
                        alt="Security verification math challenge"
                        className="h-[54px] w-auto select-none"
                      />
                    ) : (
                      <span className="text-[12px] text-rose-600 px-2 text-center">
                        {captcha.error || "Unable to load captcha"}
                      </span>
                    )}
                  </div>

                  <div className="flex-1">
                    <label htmlFor="wp-captcha-answer" className="sr-only">
                      Enter captcha result
                    </label>
                    <input
                      id="wp-captcha-answer"
                      name="captchaAnswer"
                      type="text"
                      inputMode="numeric"
                      required
                      autoComplete="off"
                      placeholder="Enter result (e.g. 24)"
                      value={form.captchaAnswer}
                      onChange={handleFieldChange("captchaAnswer")}
                      className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] font-mono text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-[#1262C5] focus:outline-none focus:ring-2 focus:ring-[#1262C5]/20"
                    />
                  </div>
                </div>
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 flex items-start gap-2 text-[13px] text-rose-800"
                >
                  <AlertCircle size={15} className="shrink-0 mt-0.5 text-rose-600" />
                  <span>{submitError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || captcha.loading}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#13BCE5] to-[#1262C5] hover:opacity-95 px-5 py-3 text-[14.5px] font-semibold text-white border-0 cursor-pointer shadow-[0_8px_24px_rgba(18,98,197,0.30)] disabled:opacity-65 transition-opacity"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending Whitepaper &amp; Preparing PDF...</span>
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    <span>Send to My Email &amp; Download PDF</span>
                  </>
                )}
              </button>

              <p className="text-[11.5px] text-slate-500 text-center m-0 leading-relaxed">
                By submitting, you receive this PDF by email and a copy of your request is shared
                with QuantZen Research (ashish.janghel@quantzenpqc.com).
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
