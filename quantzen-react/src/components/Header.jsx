import { useState, useEffect, useCallback } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { navLinks } from "../data/navLinks";
import { QuantZenMark } from "./QuantZenMark";

const SOCIAL_LINKS = {
  x: "https://x.com/quant_zen",
  linkedin: "https://www.linkedin.com/company/quantzen009/",
};

const SECURE_KEYS = [
  ...navLinks.map((link, idx) => ({
    ...link,
    keyChar: String(idx + 1),
  })),
  { path: "/press", label: "Press", keyChar: "8" },
  { path: "/contact", label: "Request Demo", keyChar: "9", isCta: true },
];

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 382 382" className="w-3.5 h-3.5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M347.445,0H34.555C15.471,0,0,15.471,0,34.555v312.889C0,366.529,15.471,382,34.555,382h312.889
	C366.529,382,382,366.529,382,347.444V34.555C382,15.471,366.529,0,347.445,0z M118.207,329.844c0,5.554-4.502,10.056-10.056,10.056
	H65.345c-5.554,0-10.056-4.502-10.056-10.056V150.403c0-5.554,4.502-10.056,10.056-10.056h42.806
	c5.554,0,10.056,4.502,10.056,10.056V329.844z M86.748,123.432c-22.459,0-40.666-18.207-40.666-40.666S64.289,42.1,86.748,42.1
	s40.666,18.207,40.666,40.666S109.208,123.432,86.748,123.432z M341.91,330.654c0,5.106-4.14,9.246-9.246,9.246H286.73
	c-5.106,0-9.246-4.14-9.246-9.246v-84.168c0-12.556,3.683-55.021-32.813-55.021c-28.309,0-34.051,29.066-35.204,42.11v97.079
	c0,5.106-4.139,9.246-9.246,9.246h-44.426c-5.106,0-9.246-4.14-9.246-9.246V149.593c0-5.106,4.14-9.246,9.246-9.246h44.426
	c5.106,0,9.246,4.14,9.246,9.246v15.655c10.497-15.753,26.097-27.912,59.312-27.912c73.552,0,73.131,68.716,73.131,106.472
	L341.91,330.654L341.91,330.654z"
      />
    </svg>
  );
}

function KeyCapIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="11" height="10" rx="2" />
      <path d="M7 11V7a4 4 0 0 1 8 0v1" />
      <path d="M14 15h7" />
      <path d="M19 15v3" />
    </svg>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pressedKey, setPressedKey] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const triggerKeyNav = useCallback(
    (item) => {
      setPressedKey(item.keyChar);
      navigate(item.path);
      closeMobile();
      window.setTimeout(() => {
        setPressedKey((cur) => (cur === item.keyChar ? null : cur));
      }, 220);
    },
    [navigate, closeMobile]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const tag = document.activeElement?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        document.activeElement?.isContentEditable
      ) {
        return;
      }
      const match = SECURE_KEYS.find((k) => k.keyChar === e.key);
      if (match) {
        e.preventDefault();
        triggerKeyNav(match);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [triggerKeyNav]);

  const isRouteActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <style>{`
        .sk-rail {
          background: linear-gradient(180deg, #070b16 0%, #0b1122 55%, #070b16 100%);
          border-right: 1px solid rgba(99, 102, 241, 0.22);
          box-shadow: 4px 0 28px rgba(2, 6, 23, 0.55), inset -1px 0 0 rgba(56, 189, 248, 0.08);
        }

        .sk-keycap {
          position: relative;
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 9px 11px;
          border-radius: 10px;
          background: linear-gradient(180deg, #131c33 0%, #0d1426 100%);
          border: 1px solid rgba(148, 163, 184, 0.16);
          box-shadow: 0 3px 0 #030712, 0 5px 12px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.07);
          color: #cbd5e1;
          text-decoration: none;
          transition: transform 0.1s ease, box-shadow 0.1s ease, border-color 0.18s ease, background 0.18s ease, color 0.18s ease;
          cursor: pointer;
        }

        .sk-keycap:hover {
          border-color: rgba(56, 189, 248, 0.42);
          color: #f8fafc;
          background: linear-gradient(180deg, #17233f 0%, #101930 100%);
        }

        .sk-keycap:active,
        .sk-keycap.sk-pressed {
          transform: translateY(2px);
          box-shadow: 0 1px 0 #030712, 0 2px 6px rgba(56, 189, 248, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.05);
        }

        .sk-keycap.sk-active {
          background: linear-gradient(180deg, #1a2849 0%, #111c36 100%);
          border-color: rgba(56, 189, 248, 0.55);
          color: #ffffff;
          box-shadow: 0 2px 0 #030712, 0 0 18px rgba(56, 189, 248, 0.18), inset 0 1px 0 rgba(125, 211, 252, 0.22);
        }

        .sk-keycap-cta {
          background: linear-gradient(180deg, #4f46e5 0%, #3730a3 100%);
          border-color: rgba(129, 140, 248, 0.65);
          color: #ffffff;
          box-shadow: 0 3px 0 #1e1b4b, 0 6px 18px rgba(79, 70, 229, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.24);
        }

        .sk-keycap-cta:hover {
          background: linear-gradient(180deg, #6366f1 0%, #4338ca 100%);
          border-color: rgba(165, 180, 252, 0.85);
          color: #ffffff;
        }

        .sk-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          flex-shrink: 0;
          border-radius: 6px;
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 700;
          background: #070b16;
          color: #94a3b8;
          border: 1px solid rgba(148, 163, 184, 0.22);
          box-shadow: inset 0 -1px 0 rgba(255, 255, 255, 0.05);
          transition: all 0.18s ease;
        }

        .sk-keycap:hover .sk-badge {
          color: #38bdf8;
          border-color: rgba(56, 189, 248, 0.45);
        }

        .sk-keycap.sk-active .sk-badge {
          background: rgba(56, 189, 248, 0.16);
          color: #38bdf8;
          border-color: rgba(56, 189, 248, 0.6);
          box-shadow: 0 0 10px rgba(56, 189, 248, 0.28);
        }

        .sk-keycap-cta .sk-badge {
          background: rgba(15, 23, 42, 0.45);
          color: #e0e7ff;
          border-color: rgba(255, 255, 255, 0.28);
        }
      `}</style>

      {/* Mobile Top Bar (< 1024px) */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 h-[60px] bg-[#070b16]/95 backdrop-blur-md border-b border-indigo-500/20 px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 no-underline" onClick={closeMobile}>
          <img src="/Logo.png" alt="QuantZen logo" className="w-8 h-8 object-contain rounded-lg" />
          <div className="flex flex-col leading-none">
            <span className="text-[16px] font-extrabold tracking-tight text-white">
              <QuantZenMark />
            </span>
            <span className="text-[9px] font-semibold tracking-[0.08em] uppercase text-slate-400">
              by QuantNexus
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            onClick={closeMobile}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold no-underline shadow-sm"
          >
            Demo
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle Secure Key navigation"
            aria-expanded={mobileOpen}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-900/90 text-slate-200 text-xs font-mono"
          >
            <KeyCapIcon size={13} />
            <span>{mobileOpen ? "CLOSE" : "KEYS"}</span>
          </button>
        </div>
      </header>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-xs"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      {/* Left-Side Secure Key Sidebar (Desktop fixed + Mobile slide-over) */}
      <aside
        aria-label="Secure Key Navigation"
        className={`sk-rail fixed top-0 left-0 bottom-0 z-50 w-[240px] flex flex-col justify-between p-4 transition-transform duration-200 ease-out ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col gap-4 overflow-y-auto pr-0.5">
          {/* Brand Module */}
          <Link
            to="/"
            onClick={closeMobile}
            className="flex items-center gap-2.5 no-underline pb-3 border-b border-slate-800/90"
          >
            <img
              src="/Logo.png"
              alt="QuantZen logo"
              className="w-9 h-9 object-contain rounded-xl bg-white/5 p-1 border border-slate-700/60"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-[18px] font-extrabold tracking-tight text-white">
                <QuantZenMark tmClassName="text-sky-400" />
              </span>
              <span className="text-[9.5px] font-semibold tracking-[0.08em] uppercase text-slate-400">
                by QuantNexus
              </span>
            </div>
          </Link>

          {/* Secure Key Status Header */}
          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#04070f] border border-slate-800/90">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.08em] uppercase text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Secure Key
            </span>
            <span className="font-mono text-[9.5px] text-slate-400 uppercase tracking-wider">
              Press 1-9
            </span>
          </div>

          {/* Keycap Navigation List */}
          <nav className="flex flex-col gap-2" aria-label="Main navigation">
            {SECURE_KEYS.map((item) => {
              const active = isRouteActive(item.path);
              const pressed = pressedKey === item.keyChar;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => triggerKeyNav(item)}
                  className={`sk-keycap ${item.isCta ? "sk-keycap-cta mt-1" : ""} ${
                    active && !item.isCta ? "sk-active" : ""
                  } ${pressed ? "sk-pressed" : ""}`}
                >
                  <span className="sk-badge" aria-hidden="true">
                    {item.keyChar}
                  </span>
                  <span className="text-[13px] font-semibold tracking-tight flex-1 truncate">
                    {item.label}
                  </span>
                  {active && !item.isCta && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]"
                      aria-hidden="true"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Hardware Footer */}
        <div className="pt-3 border-t border-slate-800/90 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider">
              1-Key Access
            </span>
            <div className="flex items-center gap-1.5">
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow QuantZen on X"
                className="w-7 h-7 rounded-md bg-slate-900 border border-slate-700/70 flex items-center justify-center text-slate-300 hover:text-sky-400 hover:border-sky-400/50 transition-colors"
              >
                <XIcon />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow QuantZen on LinkedIn"
                className="w-7 h-7 rounded-md bg-slate-900 border border-slate-700/70 flex items-center justify-center text-slate-300 hover:text-sky-400 hover:border-sky-400/50 transition-colors"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>
          <p className="font-mono text-[9.5px] text-slate-500 leading-snug m-0">
            ISO 9001:2015 · Patent App. 202641078837
          </p>
        </div>
      </aside>
    </>
  );
}
