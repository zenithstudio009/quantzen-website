import { useState } from "react";
import { Mail } from "lucide-react";
import { trackEvent } from "../lib/analytics";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL || ""}/api/newsletter`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Subscription failed");
      }

      setStatus("success");
      setFeedback(data.message || "Subscribed successfully.");
      trackEvent("newsletter_subscribe", { source: "intelligence_brief" });
      setEmail("");
    } catch (err) {
      setStatus("error");
      setFeedback(err.message || "Unable to subscribe right now. Please try again.");
    }
  };

  return (
    <section
      className="relative left-1/2 w-screen -translate-x-1/2 flex items-center justify-center overflow-hidden px-6 py-24"
      style={{
        background:
          "linear-gradient(135deg, #e9e4fb 0%, #eef1fb 35%, #f4eefb 65%, #ece6fb 100%)",
      }}
    >
      <style>{`
        @property --border-angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }

        @keyframes borderSpin {
          to { --border-angle: 360deg; }
        }

        .qz-border-wrap {
          position: relative;
          padding: 1.5px;
          border-radius: 25.5px;
          background: linear-gradient(rgba(99,102,241,0.08), rgba(99,102,241,0.08));
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease;
          --border-angle: 0deg;
        }

        .qz-border-wrap:hover {
          transform: scale(1.02) translateY(-4px);
          box-shadow: 0 20px 55px rgba(99, 102, 241, 0.22);
          background: conic-gradient(
            from var(--border-angle),
            rgba(99,102,241,0.1) 0%,
            #6366f1 8%,
            #a5b4fc 14%,
            #7dd3fc 20%,
            rgba(99,102,241,0.1) 30%,
            rgba(99,102,241,0.1) 100%
          );
          animation: borderSpin 2.8s linear infinite;
        }

        .qz-inner-card {
          border-radius: 24px;
          background: rgba(255,255,255,0.96);
        }
      `}</style>

      <div className="qz-border-wrap w-full max-w-[620px]">
        <div className="qz-inner-card p-10 backdrop-blur-sm max-[640px]:p-7">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
                <Mail size={16} />
              </span>
              <span className="font-mono text-[13px] font-bold tracking-[0.08em] uppercase text-slate-900">
                QuantNexus Intelligence Brief
              </span>
            </div>

            <p className="max-w-[460px] text-[15px] leading-relaxed text-slate-600">
              Engineering briefings on Post-Quantum Cryptography, CycloneDX CBOM,
              Autonomous AI Security Intelligence, and regulatory timelines (RBI Q-SAFE,
              DPDP, CNSA 2.0, and EU CRA).
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-7 flex w-full max-w-[400px] flex-col gap-3"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Work email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email address"
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-[14px] text-slate-700 placeholder:text-slate-400 outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-lg py-2.5 text-[14px] font-semibold text-white transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-70 cursor-pointer border-0"
                style={{
                  background: "linear-gradient(135deg, #0ea5e9, #4f46e5)",
                }}
              >
                {status === "loading"
                  ? "Subscribing..."
                  : status === "success"
                  ? "Subscribed ✓"
                  : "Subscribe to Briefings"}
              </button>
            </form>

            {feedback && (
              <p
                className={`mt-3 text-[12.5px] font-medium ${
                  status === "error" ? "text-rose-600" : "text-emerald-700"
                }`}
              >
                {feedback}
              </p>
            )}

            <p className="mt-4 text-[12px] text-slate-500">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
