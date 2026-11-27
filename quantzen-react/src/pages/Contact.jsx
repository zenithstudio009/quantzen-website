import { useState } from "react";
import PageMeta from "../components/PageMeta";
import Button from "../components/Button";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import { trackEvent } from "../lib/analytics";

const contactItems = [
  {
    title: "Live platform demonstration",
    body: "Walk through 6-language CycloneDX CBOM discovery, fixed-buffer agility scoring, sandboxed PQC diffs, and 24/7 Red Agent verification.",
    icon: (
      <path
        d="M4 12c2.4-4.2 5.2-6.3 8-6.3s5.6 2.1 8 6.3c-2.4 4.2-5.2 6.3-8 6.3s-5.6-2.1-8-6.3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Banking, fintech & OEM pilots",
    body: "Scope an on-premises or air-gapped evaluation aligned with RBI Q-SAFE, DPDP Rules, CNSA 2.0, or EU CRA.",
    icon: (
      <path
        d="M12 4.5v3M12 16.5v3M4.5 12h3M16.5 12h3M7 7l2 2M17 17l-2-2M17 7l-2 2M7 17l2-2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    ),
  },
  {
    title: "PQC & SI partnership inquiries",
    body: "Explore co-sell, system-integrator workbench integration, and neutral Verify → Route → Prove routing.",
    icon: (
      <path
        d="M8.5 15.5 5.8 12.8a2.5 2.5 0 1 1 3.5-3.5l.7.7M15.5 8.5l2.7 2.7a2.5 2.5 0 1 1-3.5 3.5l-.7-.7M9.5 14.5l5-5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Technical & semiconductor workshops",
    body: "Deep-dive sessions with our engineers on CBOM, agility blockers, hybrid PQC, or 5-stage silicon lifecycle readiness.",
    icon: (
      <path
        d="M5 5.5h14a1 1 0 0 1 1 1V15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1ZM9 20h6M12 16v4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "On-premise & air-gapped deployment",
    body: "Plan a controlled rollout inside client-owned data centers, AWS accounts, or isolated firmware pipelines.",
    icon: (
      <path
        d="M4 19V9.5l8-4.5 8 4.5V19M4 19h16M9 19v-5h6v5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
];

const fieldInputClass =
  "w-full rounded-[10px] border border-slate-200 bg-white px-[13px] py-3 font-body text-sm text-slate-900 placeholder-slate-400 outline-none transition-all duration-150 focus:border-indigo-500 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)] hover:border-slate-300";

const fieldLabelClass =
  "mb-1.5 block font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-slate-600";

function LatticeFieldLight() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(79,70,229,0.14) 1px, transparent 0)",
        backgroundSize: "28px 28px",
        WebkitMaskImage: "radial-gradient(55% 55% at 30% 10%, black 0%, transparent 75%)",
        maskImage: "radial-gradient(55% 55% at 30% 10%, black 0%, transparent 75%)",
      }}
    />
  );
}

function ThankYouModal({ open, onClose }) {
  if (!open) return null;

  return (
    <>
      <style>{`
        @keyframes contactModalIn {
          from { opacity: 0; transform: translateY(10px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes contactOverlayIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .contact-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(15, 23, 42, 0.45);
          backdrop-filter: blur(4px);
          animation: contactOverlayIn 0.2s ease;
        }
        .contact-modal-card {
          position: relative;
          width: 100%;
          max-width: 380px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          padding: 40px 32px 32px;
          text-align: center;
          box-shadow: 0 24px 60px rgba(30, 27, 75, 0.22);
          animation: contactModalIn 0.32s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
      `}</style>

      <div className="contact-modal-overlay" onClick={onClose} role="presentation">
        <div
          className="contact-modal-card"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="absolute top-3.5 right-3.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 hover:border-indigo-500 hover:text-indigo-600 cursor-pointer"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>

          <div
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full"
            style={{ background: "linear-gradient(135deg, #0ea5e9, #4f46e5)" }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M5 12.5L10 17.5L19 7.5" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <h3 id="contact-modal-title" className="text-[19px] font-semibold text-slate-900">
            Thank You
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Your message has been received. Our team at QuantNexus will get back to you shortly.
          </p>

          <Button onClick={onClose} className="mt-6 w-full justify-center text-white">
            Got it
          </Button>
        </div>
      </div>
    </>
  );
}

export default function Contact() {
  const [form, setForm] = useState({
    organization: "",
    email: "",
    interest: "A product demonstration",
    context: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [showThankYou, setShowThankYou] = useState(false);

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.organization.trim() || !form.email.trim()) {
      setErrorMsg("Please provide your organization name and work email.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || ""}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || (data.errors && data.errors[0]) || "Submission failed");
      }

      setSubmitted(true);
      setShowThankYou(true);
      trackEvent("demo_request_submit", { interest_category: form.interest });
      setForm({
        organization: "",
        email: "",
        interest: "A product demonstration",
        context: "",
      });
    } catch (err) {
      setErrorMsg(err.message || "Unable to submit right now. Please email ashish.janghel@quantzenpqc.com.");
    } finally {
      setSubmitting(false);
    }
  };

  const closeThankYou = () => setShowThankYou(false);

  return (
    <>
      <PageMeta
        path="/contact"
        title="Request a Demo or Quantum Readiness Assessment | QuantZen"
        exactTitle={true}
        description="Contact QuantNexus Technology Private Limited in Bengaluru for QuantZen demos, private perimeter pilots, CBOM assessments, and enterprise PQC evaluations."
        breadcrumbs={[{ name: "Contact", path: "/contact" }]}
      />

      <Section className="bg-white">
        <Wrap>
          <div className="relative overflow-hidden px-4 py-12 sm:px-10">
            <LatticeFieldLight />

            <div className="relative">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-500">
                Contact QuantNexus
              </span>
              <h1 className="mt-3.5 max-w-[780px] text-[34px] font-semibold leading-[1.2] tracking-tight text-slate-900 max-[860px]:text-[27px]">
                Begin your{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                    backgroundSize: "200% auto",
                    animation: "shimmer 3s linear infinite",
                  }}
                >
                  quantum-safe transition
                </span>{" "}
                inside your perimeter.
              </h1>
              <p className="mt-4.5 max-w-[700px] text-lg text-slate-600">
                Whether you are preparing a bank or fintech platform for RBI Q-SAFE and DPDP Rules,
                hardening embedded firmware for EU CRA and CNSA 2.0, or exploring PQC partner
                workflows, our Bengaluru engineering team will meet you where your systems run.
              </p>

              <div className="mt-10 grid grid-cols-[1.1fr_1fr] gap-10 max-[860px]:grid-cols-1">
                <div className="flex flex-col gap-3">
                  {contactItems.map((item) => (
                    <div
                      className="group flex gap-4 rounded-2xl border border-transparent px-3 py-4 transition-all duration-200 hover:border-slate-200 hover:bg-slate-50/70"
                      key={item.title}
                    >
                      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors duration-200 group-hover:bg-indigo-600 group-hover:text-white">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          {item.icon}
                        </svg>
                      </span>
                      <div>
                        <h2 className="text-base font-semibold text-slate-900">{item.title}</h2>
                        <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
                      </div>
                    </div>
                  ))}

                  <div className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo-700">
                      QuantNexus Technology Private Limited
                    </p>
                    <p className="mt-1.5 text-sm text-slate-700">
                      HSR Layout, Bengaluru, Karnataka, India
                    </p>
                    <p className="mt-1 text-sm text-slate-600 font-mono">
                      CIN: U63999KA2026PTC222762 · GSTIN: 29AABCQ2904R1ZX
                    </p>
                    <p className="mt-2 text-sm text-slate-700">
                      <a href="mailto:ashish.janghel@quantzenpqc.com" className="font-semibold text-indigo-700 hover:underline">
                        ashish.janghel@quantzenpqc.com
                      </a>{" "}
                      ·{" "}
                      <a href="tel:+918147875359" className="font-semibold text-indigo-700 hover:underline">
                        +91 8147875359
                      </a>
                    </p>
                  </div>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-7.5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_40px_-24px_rgba(30,27,75,0.35)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full opacity-[0.14] blur-2xl"
                    style={{
                      background: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                    }}
                  />

                  <h2 className="mb-1.5 text-[19px] font-semibold text-slate-900">
                    Start a conversation
                  </h2>
                  <p className="mb-6 text-sm text-slate-600">
                    For banks, fintechs, embedded OEMs, enterprises, and technology partners.
                  </p>

                  <div className="mb-4">
                    <label htmlFor="contact-org" className={fieldLabelClass}>
                      Organization
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      required
                      placeholder="Organization name"
                      value={form.organization}
                      onChange={handleChange("organization")}
                      className={fieldInputClass}
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="contact-email" className={fieldLabelClass}>
                      Work email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@organization.com"
                      value={form.email}
                      onChange={handleChange("email")}
                      className={fieldInputClass}
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="contact-interest" className={fieldLabelClass}>
                      I&rsquo;m interested in
                    </label>
                    <select
                      id="contact-interest"
                      value={form.interest}
                      onChange={handleChange("interest")}
                      className={`${fieldInputClass} cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2394a3b8%22 stroke-width=%222%22><polyline points=%226 9 12 15 18 9%22/></svg>')] bg-[length:16px] bg-[right_14px_center] bg-no-repeat pr-9`}
                    >
                      <option value="A product demonstration">A product demonstration</option>
                      <option value="A pilot program">A pilot program</option>
                      <option value="A partnership">A partnership</option>
                      <option value="A technical workshop">A technical workshop</option>
                      <option value="An enterprise deployment">An enterprise deployment</option>
                    </select>
                  </div>
                  <div className="mb-5">
                    <label htmlFor="contact-context" className={fieldLabelClass}>
                      Context
                    </label>
                    <textarea
                      id="contact-context"
                      rows={3}
                      placeholder="Your sector, code/cloud/firmware scope, or regulatory timeline"
                      value={form.context}
                      onChange={handleChange("context")}
                      className={`${fieldInputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-[9px] bg-gradient-to-br from-sky-500 to-indigo-600 px-[22px] py-[13px] font-body text-[15px] font-semibold text-white border-0 cursor-pointer shadow-[0_10px_30px_-10px_rgba(99,102,241,0.65)] transition-transform duration-150 hover:-translate-y-0.5 disabled:opacity-70"
                  >
                    {submitting ? "Sending request..." : "Request engagement →"}
                  </button>

                  {errorMsg && (
                    <p className="mt-4 font-mono text-xs text-rose-600">{errorMsg}</p>
                  )}

                  {submitted && (
                    <p className="mt-4 flex items-center gap-1.5 font-mono text-xs text-emerald-700">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12.5L10 17.5L19 7.5"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Thank you. Your inquiry has been received by our team.
                    </p>
                  )}

                  <p className="mt-4 border-t border-slate-100 pt-4 font-mono text-xs text-slate-500">
                    Prefer email? Reach the team at{" "}
                    <a href="mailto:ashish.janghel@quantzenpqc.com" className="text-indigo-600 hover:underline">
                      ashish.janghel@quantzenpqc.com
                    </a>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </Wrap>
      </Section>

      <ThankYouModal open={showThankYou} onClose={closeThankYou} />
    </>
  );
}
